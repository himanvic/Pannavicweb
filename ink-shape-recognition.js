(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.VyuharaInkShapeRecognition = api;
  }
}(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';

  function distance(first, second) {
    return Math.hypot(first.x - second.x, first.y - second.y);
  }

  function distanceToSegment(point, start, end) {
    const deltaX = end.x - start.x;
    const deltaY = end.y - start.y;
    const lengthSquared = deltaX * deltaX + deltaY * deltaY;
    if (lengthSquared === 0) return distance(point, start);
    const projection = ((point.x - start.x) * deltaX + (point.y - start.y) * deltaY) / lengthSquared;
    const progress = Math.max(0, Math.min(1, projection));
    return distance(point, {
      x: start.x + progress * deltaX,
      y: start.y + progress * deltaY
    });
  }

  function isLine(points, diagonal) {
    const start = points[0];
    const end = points[points.length - 1];
    const chordLength = distance(start, end);
    if (chordLength < diagonal * 0.8) return false;

    let pathLength = 0;
    for (let index = 1; index < points.length; index += 1) {
      pathLength += distance(points[index - 1], points[index]);
    }

    if (pathLength === 0 || chordLength / pathLength < 0.92) return false;
    return points.every(point => distanceToSegment(point, start, end) <= diagonal * 0.06);
  }

  function isEllipse(points, minX, maxX, minY, maxY) {
    const radiusX = (maxX - minX) / 2;
    const radiusY = (maxY - minY) / 2;
    if (radiusX < 2 || radiusY < 2 ||
        Math.min(radiusX, radiusY) / Math.max(radiusX, radiusY) < 0.12) return false;

    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    let squaredError = 0;
    points.forEach(point => {
      const normalizedX = (point.x - centerX) / radiusX;
      const normalizedY = (point.y - centerY) / radiusY;
      const error = Math.hypot(normalizedX, normalizedY) - 1;
      squaredError += error * error;
    });
    return Math.sqrt(squaredError / points.length) <= 0.14;
  }

  function isRectangle(points, minX, maxX, minY, maxY, diagonal) {
    const tolerance = diagonal * 0.06;
    let left = 0;
    let right = 0;
    let top = 0;
    let bottom = 0;
    let onEdge = 0;
    points.forEach(point => {
      const nearLeft = point.x - minX <= tolerance;
      const nearRight = maxX - point.x <= tolerance;
      const nearTop = point.y - minY <= tolerance;
      const nearBottom = maxY - point.y <= tolerance;
      if (nearLeft) left += 1;
      if (nearRight) right += 1;
      if (nearTop) top += 1;
      if (nearBottom) bottom += 1;
      if (nearLeft || nearRight || nearTop || nearBottom) onEdge += 1;
    });

    const count = points.length;
    return left / count >= 0.12 &&
      right / count >= 0.12 &&
      top / count >= 0.12 &&
      bottom / count >= 0.12 &&
      onEdge / count >= 0.72;
  }

  function isTriangle(points, minX, maxX, minY, maxY, diagonal) {
    const topPt = points.reduce((best, p) => (p.y < best.y ? p : best), points[0]);
    const botLeft = points.reduce((best, p) => (p.y - p.x > best.y - best.x ? p : best), points[0]);
    const botRight = points.reduce((best, p) => (p.y + p.x > best.y + best.x ? p : best), points[0]);
    const verts = [topPt, botLeft, botRight];
    if (distance(verts[0], verts[1]) < diagonal * 0.3 ||
        distance(verts[1], verts[2]) < diagonal * 0.3 ||
        distance(verts[2], verts[0]) < diagonal * 0.3) return null;
    const tol = diagonal * 0.1;
    const onSides = points.filter((p) =>
      distanceToSegment(p, verts[0], verts[1]) <= tol ||
      distanceToSegment(p, verts[1], verts[2]) <= tol ||
      distanceToSegment(p, verts[2], verts[0]) <= tol
    ).length;
    if (onSides / points.length < 0.78) return null;
    return [verts[0], verts[1], verts[2], verts[0]];
  }

  function isArrow(points, diagonal) {
    if (points.length < 4) return null;
    const start = points[0];
    const end = points[points.length - 1];
    const distStartEnd = distance(start, end);
    if (distStartEnd < diagonal * 0.45) return null;
    // Find farthest point from start (the arrow tip)
    let tipIdx = 0, tipDist = 0;
    for (let i = 1; i < points.length; i++) {
      const d = distance(start, points[i]);
      if (d > tipDist) { tipDist = d; tipIdx = i; }
    }
    if (tipIdx < 2 || tipIdx >= points.length - 1) return null;
    const shaftLen = tipDist;
    if (shaftLen < diagonal * 0.7) return null;
    const shaftPts = points.slice(0, tipIdx + 1);
    if (!shaftPts.every((p) => distanceToSegment(p, start, points[tipIdx]) <= diagonal * 0.08)) return null;
    const tip = points[tipIdx];
    const angle = Math.atan2(tip.y - start.y, tip.x - start.x);
    const headLen = Math.max(10, shaftLen * 0.22);
    const leftWing = { x: tip.x - headLen * Math.cos(angle - Math.PI / 6), y: tip.y - headLen * Math.sin(angle - Math.PI / 6) };
    const rightWing = { x: tip.x - headLen * Math.cos(angle + Math.PI / 6), y: tip.y - headLen * Math.sin(angle + Math.PI / 6) };
    return [start, tip, leftWing, tip, rightWing];
  }

  function createEllipsePoints(minX, maxX, minY, maxY) {
    const segmentCount = 48;
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    const radiusX = (maxX - minX) / 2;
    const radiusY = (maxY - minY) / 2;
    const result = [];
    for (let index = 0; index <= segmentCount; index += 1) {
      const angle = 2 * Math.PI * index / segmentCount;
      result.push({
        x: centerX + radiusX * Math.cos(angle),
        y: centerY + radiusY * Math.sin(angle)
      });
    }
    result[result.length - 1] = result[0];
    return result;
  }

  function recognizeShape(inputPoints) {
    if (!Array.isArray(inputPoints) || inputPoints.length < 2 ||
        inputPoints.some(point => !point ||
          !Number.isFinite(point.x) || !Number.isFinite(point.y))) {
      return null;
    }

    const points = inputPoints.map(point => ({ x: point.x, y: point.y }));
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    points.forEach(point => {
      minX = Math.min(minX, point.x);
      maxX = Math.max(maxX, point.x);
      minY = Math.min(minY, point.y);
      maxY = Math.max(maxY, point.y);
    });
    const diagonal = Math.hypot(maxX - minX, maxY - minY);
    if (diagonal < 4) return null;

    if (isLine(points, diagonal)) {
      return {
        kind: 'line',
        points: [points[0], points[points.length - 1]]
      };
    }

    const arrowPts = isArrow(points, diagonal);
    if (arrowPts) {
      return { kind: 'arrow', points: arrowPts };
    }

    if (distance(points[0], points[points.length - 1]) > diagonal * 0.16) return null;

    if (points.length >= 6) {
      const triPts = isTriangle(points, minX, maxX, minY, maxY, diagonal);
      if (triPts && !isRectangle(points, minX, maxX, minY, maxY, diagonal)) {
        return { kind: 'triangle', points: triPts };
      }
    }

    if (points.length >= 8 && isEllipse(points, minX, maxX, minY, maxY)) {
      return {
        kind: 'ellipse',
        points: createEllipsePoints(minX, maxX, minY, maxY)
      };
    }

    if (points.length >= 5 && isRectangle(points, minX, maxX, minY, maxY, diagonal)) {
      return {
        kind: 'rectangle',
        points: [
          { x: minX, y: minY },
          { x: maxX, y: minY },
          { x: maxX, y: maxY },
          { x: minX, y: maxY },
          { x: minX, y: minY }
        ]
      };
    }

    return null;
  }

  return { recognizeShape };
}));
