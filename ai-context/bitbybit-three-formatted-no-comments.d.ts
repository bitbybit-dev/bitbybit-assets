declare namespace Bit {
    declare namespace Inputs {
        declare namespace Base {
            type Color = string;
            type ColorRGB = {
                r: number;
                g: number;
                b: number;
            };
            type ColorRGBA = {
                r: number;
                g: number;
                b: number;
                a: number;
            };
            type Material = any;
            type Point2 = [
                number,
                number
            ];
            type Vector2 = [
                number,
                number
            ];
            type Point3 = [
                number,
                number,
                number
            ];
            type Vector3 = [
                number,
                number,
                number
            ];
            type Quaternion = [
                number,
                number,
                number,
                number
            ];
            type Axis3 = {
                origin: Base.Point3;
                direction: Base.Vector3;
            };
            type Axis2 = {
                origin: Base.Point2;
                direction: Base.Vector2;
            };
            type Segment2 = [
                Point2,
                Point2
            ];
            type Segment3 = [
                Point3,
                Point3
            ];
            type TrianglePlane3 = {
                normal: Vector3;
                d: number;
            };
            type Triangle3 = [
                Base.Point3,
                Base.Point3,
                Base.Point3
            ];
            type TrianglePoint3 = {
                point: Point3;
                weights: Vector3;
            };
            type Mesh3 = Triangle3[];
            type IndexedMesh = {
                positions: number[];
                indices: number[];
                normals?: number[];
            };
            type MeshWindingPieces = {
                turnOver: boolean[];
                pieces: number[];
                count: number;
            };
            type Frame = {
                origin: Base.Point3;
                normal: Base.Vector3;
                direction: Base.Vector3;
            };
            type Plane3 = Frame;
            type BoundingBox = {
                min: Base.Point3;
                max: Base.Point3;
                center?: Base.Point3;
                width?: number;
                height?: number;
                length?: number;
            };
            type Line2 = {
                start: Base.Point2;
                end: Base.Point2;
            };
            type Line3 = {
                start: Base.Point3;
                end: Base.Point3;
            };
            type Polyline3 = {
                points: Base.Point3[];
                isClosed?: boolean;
                color?: string | number[];
            };
            type Polyline2 = {
                points: Base.Point2[];
                isClosed?: boolean;
                color?: string | number[];
            };
            type TransformMatrix3x3 = [
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number
            ];
            type TransformMatrixes3x3 = TransformMatrix3x3[];
            type TransformMatrix = [
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number
            ];
            type TransformMatrixes = TransformMatrix[];
            type RecipeRange = [
                number,
                number
            ];
            interface RecipeBuffers {
                f64: Float64Array;
                i32: Int32Array;
            }
            interface RecipePolygonNode {
                op: "polygon";
                points: RecipeRange;
                holes: RecipeRange[];
            }
            interface RecipeCircleNode {
                op: "circle";
                center: Point2;
                radius: number;
            }
            interface RecipeExtrudeNode {
                op: "extrude";
                profile: number;
                direction: Vector3;
                depth: number;
            }
            interface RecipeHalfSpaceNode {
                op: "halfSpace";
                origin: Point3;
                normal: Vector3;
            }
            interface RecipeDifferenceNode {
                op: "difference";
                of: number;
                tools: number[];
            }
            interface RecipeTransformNode {
                op: "transform";
                of: number;
                matrix: TransformMatrix;
            }
            interface RecipeVoidsNode {
                op: "voids";
                host: number;
                openings: number[];
            }
            interface RecipeTrianglesNode {
                op: "triangles";
                positions: RecipeRange;
                indices: RecipeRange;
            }
            interface RecipeCompoundNode {
                op: "compound";
                of: number[];
            }
            interface RecipeUnionNode {
                op: "union";
                of: number[];
            }
            interface RecipeIntersectionNode {
                op: "intersection";
                of: number[];
            }
            interface RecipeRevolveNode {
                op: "revolve";
                profile: number;
                origin: Point2;
                direction: Vector2;
                angle: number;
            }
            interface RecipeLoftNode {
                op: "loft";
                profiles: number[];
                frames: RecipeRange;
            }
            interface RecipeBrepPlacement {
                origin: Point3;
                axis: Vector3;
                xDirection: Vector3;
            }
            interface RecipeBrepLine {
                kind: "line";
                origin: Point3;
                direction: Vector3;
            }
            interface RecipeBrepCircle extends RecipeBrepPlacement {
                kind: "circle";
                radius: number;
            }
            interface RecipeBrepEllipse extends RecipeBrepPlacement {
                kind: "ellipse";
                xRadius: number;
                yRadius: number;
            }
            interface RecipeBrepBSplineCurve {
                kind: "bspline";
                degree: number;
                points: RecipeRange;
                weights?: RecipeRange | undefined;
                knots: RecipeRange;
                multiplicities: number[];
            }
            type RecipeBrepCurve = RecipeBrepLine | RecipeBrepCircle | RecipeBrepEllipse | RecipeBrepBSplineCurve;
            interface RecipeBrepPlane extends RecipeBrepPlacement {
                kind: "plane";
            }
            interface RecipeBrepCylinder extends RecipeBrepPlacement {
                kind: "cylinder";
                radius: number;
            }
            interface RecipeBrepCone extends RecipeBrepPlacement {
                kind: "cone";
                radius: number;
                semiAngle: number;
            }
            interface RecipeBrepSphere extends RecipeBrepPlacement {
                kind: "sphere";
                radius: number;
            }
            interface RecipeBrepTorus extends RecipeBrepPlacement {
                kind: "torus";
                majorRadius: number;
                minorRadius: number;
            }
            interface RecipeBrepBSplineSurface {
                kind: "bspline";
                uDegree: number;
                vDegree: number;
                uCount: number;
                vCount: number;
                points: RecipeRange;
                weights?: RecipeRange | undefined;
                uKnots: RecipeRange;
                uMultiplicities: number[];
                vKnots: RecipeRange;
                vMultiplicities: number[];
            }
            interface RecipeBrepRevolution {
                kind: "revolution";
                curve: number;
                origin: Point3;
                axis: Vector3;
            }
            interface RecipeBrepExtrusion {
                kind: "extrusion";
                curve: number;
                direction: Vector3;
            }
            type RecipeBrepSurface = RecipeBrepPlane | RecipeBrepCylinder | RecipeBrepCone | RecipeBrepSphere | RecipeBrepTorus | RecipeBrepBSplineSurface | RecipeBrepRevolution | RecipeBrepExtrusion;
            interface RecipeBrepEdge {
                curve: number;
                start: number;
                end: number;
                sameSense?: boolean | undefined;
                parameters?: [
                    number,
                    number
                ] | undefined;
            }
            interface RecipeBrepBound {
                outer: boolean;
                edges: number[];
                forward: boolean[];
            }
            interface RecipeBrepFace {
                surface: number;
                sameSense: boolean;
                bounds: RecipeBrepBound[];
            }
            interface RecipeBrepSolid {
                outer: number[];
                voids?: number[][] | undefined;
            }
            interface RecipeBrepNode {
                op: "brep";
                vertices: RecipeRange;
                curves: RecipeBrepCurve[];
                surfaces: RecipeBrepSurface[];
                edges: RecipeBrepEdge[];
                faces: RecipeBrepFace[];
                closed: boolean;
                solids?: RecipeBrepSolid[] | undefined;
                fallback?: number | undefined;
            }
            type RecipeNode = RecipePolygonNode | RecipeCircleNode | RecipeExtrudeNode | RecipeHalfSpaceNode | RecipeDifferenceNode | RecipeTransformNode | RecipeVoidsNode | RecipeTrianglesNode | RecipeCompoundNode | RecipeUnionNode | RecipeIntersectionNode | RecipeRevolveNode | RecipeLoftNode | RecipeBrepNode;
            type RecipeTagValue = string | number | boolean | number[];
            interface RecipeRoot {
                node: number;
                matrix: TransformMatrix;
                tag: Record<string, RecipeTagValue>;
                group?: number | undefined;
            }
            interface RecipeGroup {
                name: string;
                parent?: number | undefined;
                tag: Record<string, RecipeTagValue>;
            }
            interface Recipe {
                format: "bitbybit.recipe";
                version: 1;
                millimetresPerUnit: number;
                tolerance: number;
                buffers: RecipeBuffers;
                nodes: RecipeNode[];
                roots: RecipeRoot[];
                groups?: RecipeGroup[] | undefined;
            }
            enum horizontalAlignEnum {
                left = "left",
                center = "center",
                right = "right"
            }
            enum verticalAlignmentEnum {
                top = "top",
                middle = "middle",
                bottom = "bottom"
            }
            enum topBottomEnum {
                top = "top",
                bottom = "bottom"
            }
            enum basicAlignmentEnum {
                topLeft = "topLeft",
                topMid = "topMid",
                topRight = "topRight",
                midLeft = "midLeft",
                midMid = "midMid",
                midRight = "midRight",
                bottomLeft = "bottomLeft",
                bottomMid = "bottomMid",
                bottomRight = "bottomRight"
            }
            enum unitOfLengthEnum {
                millimetre = "mm",
                centimetre = "cm",
                metre = "m",
                inch = "in"
            }
            enum coordinateSystemEnum {
                leftHanded = "leftHanded",
                rightHanded = "rightHanded"
            }
            enum upAxisConversionEnum {
                keep = "keep",
                zUpToYUp = "zUpToYUp",
                yUpToZUp = "yUpToZUp"
            }
            enum loopFillRuleEnum {
                evenOdd = "evenOdd",
                nonZero = "nonZero"
            }
            enum colorMapStrategyEnum {
                firstColorForAll = "firstColorForAll",
                lastColorRemainder = "lastColorRemainder",
                repeatColors = "repeatColors",
                reversedColors = "reversedColors"
            }
            type VerbCurve = {
                tessellate: (options: any) => any;
            };
            type VerbSurface = {
                tessellate: (options: any) => any;
            };
            type Texture = any;
        }
        declare namespace JSCAD {
            type JSCADVec2 = [
                number,
                number
            ];
            type JSCADVec3 = [
                number,
                number,
                number
            ];
            type JSCADMat4 = [
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number,
                number
            ];
            type JSCADPlane = [
                number,
                number,
                number,
                number
            ];
            type JSCADColor = [
                number,
                number,
                number
            ] | [
                number,
                number,
                number,
                number
            ];
            type JSCADPoly3 = {
                vertices: JSCADVec3[];
                color?: JSCADColor;
                plane?: JSCADPlane;
            };
            type JSCADGeom2 = {
                sides: [
                    JSCADVec2,
                    JSCADVec2
                ][];
                transforms: JSCADMat4;
                color?: JSCADColor;
            };
            type JSCADGeom3 = {
                polygons: JSCADPoly3[];
                transforms: JSCADMat4;
                color?: JSCADColor;
            };
            type JSCADPath2 = {
                points: JSCADVec2[];
                isClosed: boolean;
                transforms: JSCADMat4;
                color?: JSCADColor;
            };
            type JSCADEntity = JSCADGeom2 | JSCADGeom3 | JSCADPath2;
            type JSCADMeshData = {
                positions: number[];
                normals: number[];
                indices: number[];
                transforms: JSCADMat4;
            };
            class PolylinePropertiesDto {
                constructor(points?: Base.Point3[], isClosed?: boolean);
                points: Base.Point3[];
                isClosed?: boolean | undefined;
                color?: string | number[] | undefined;
            }
            enum solidCornerTypeEnum {
                edge = "edge",
                round = "round",
                chamfer = "chamfer"
            }
            enum jscadTextAlignEnum {
                left = "left",
                center = "center",
                right = "right"
            }
            class MeshDto {
                constructor(mesh?: JSCADEntity);
                mesh: JSCADEntity;
            }
            class MeshesDto {
                constructor(meshes?: JSCADEntity[]);
                meshes: JSCADEntity[];
            }
            class DrawSolidMeshDto<T> {
                constructor(mesh?: JSCADEntity, opacity?: number, colours?: string | string[], updatable?: boolean, hidden?: boolean, jscadMesh?: T, drawTwoSided?: boolean, backFaceColour?: string, backFaceOpacity?: number);
                mesh: JSCADEntity;
                opacity?: number | undefined;
                colours?: string | string[] | undefined;
                updatable?: boolean | undefined;
                hidden?: boolean | undefined;
                jscadMesh?: T | undefined;
                drawTwoSided?: boolean | undefined;
                backFaceColour?: string | undefined;
                backFaceOpacity?: number | undefined;
            }
            class DrawSolidMeshesDto<T> {
                constructor(meshes?: JSCADEntity[], opacity?: number, colours?: string | string[], updatable?: boolean, hidden?: boolean, jscadMesh?: T, drawTwoSided?: boolean, backFaceColour?: string, backFaceOpacity?: number);
                meshes?: JSCADEntity[] | undefined;
                opacity?: number | undefined;
                colours?: string | string[] | undefined;
                updatable?: boolean | undefined;
                hidden?: boolean | undefined;
                jscadMesh?: T | undefined;
                drawTwoSided?: boolean | undefined;
                backFaceColour?: string | undefined;
                backFaceOpacity?: number | undefined;
            }
            class DrawPathDto<T> {
                constructor(path?: JSCADEntity, colour?: string, opacity?: number, width?: number, updatable?: boolean, pathMesh?: T);
                path: JSCADEntity;
                colour?: string | undefined;
                opacity?: number | undefined;
                width?: number | undefined;
                updatable?: boolean | undefined;
                pathMesh?: T | undefined;
            }
            class TransformSolidsDto {
                constructor(meshes?: JSCADEntity[], transformation?: Base.TransformMatrixes);
                meshes: JSCADEntity[];
                transformation: Base.TransformMatrixes;
            }
            class TransformSolidDto {
                constructor(mesh?: JSCADEntity, transformation?: Base.TransformMatrixes);
                mesh: JSCADEntity;
                transformation: Base.TransformMatrixes;
            }
            class DownloadSolidDto {
                constructor(mesh?: JSCADEntity, fileName?: string);
                mesh: JSCADEntity;
                fileName: string;
            }
            class DownloadGeometryDto {
                constructor(geometry?: JSCADEntity | JSCADEntity[], fileName?: string, options?: Record<string, unknown>);
                geometry: JSCADEntity | JSCADEntity[];
                fileName?: string | undefined;
                options?: Record<string, unknown> | undefined;
            }
            class DownloadSolidsDto {
                constructor(meshes?: JSCADEntity[], fileName?: string);
                meshes: JSCADEntity[];
                fileName: string;
            }
            class ColorizeDto {
                constructor(geometry?: JSCADEntity, color?: string);
                geometry: JSCADEntity | JSCADEntity[];
                color?: string | undefined;
            }
            class BooleanObjectsDto {
                constructor(meshes?: JSCADEntity[]);
                meshes: JSCADEntity[];
            }
            class BooleanTwoObjectsDto {
                constructor(first?: JSCADEntity, second?: JSCADEntity);
                first: JSCADEntity;
                second: JSCADEntity;
            }
            class BooleanObjectsFromDto {
                constructor(from?: JSCADEntity, meshes?: JSCADEntity[]);
                from: JSCADEntity;
                meshes: JSCADEntity[];
            }
            class MinkowskiSumDto {
                constructor(meshes?: JSCADEntity[]);
                meshes: JSCADEntity[];
            }
            class ExpansionDto {
                constructor(geometry?: JSCADEntity, delta?: number, corners?: solidCornerTypeEnum, segments?: number);
                geometry: JSCADEntity;
                delta?: number | undefined;
                corners?: solidCornerTypeEnum | undefined;
                segments?: number | undefined;
            }
            class ExpandDto {
                constructor(geometry?: JSCADEntity, delta?: number, corners?: solidCornerTypeEnum, segments?: number);
                geometry: JSCADEntity;
                delta?: number | undefined;
                corners?: solidCornerTypeEnum | undefined;
                segments?: number | undefined;
            }
            class ExtrudeLinearDto {
                constructor(geometry?: JSCADEntity, height?: number, twistAngle?: number, twistSteps?: number);
                geometry: JSCADEntity;
                height?: number | undefined;
                twistAngle?: number | undefined;
                twistSteps?: number | undefined;
            }
            class HullDto {
                constructor(meshes?: JSCADEntity[]);
                meshes: JSCADEntity[];
            }
            class SolidDto {
                constructor(mesh?: JSCADEntity);
                mesh: JSCADEntity;
            }
            abstract class ExtrudeRectangularSharedDto {
                height?: number | undefined;
                size?: number | undefined;
            }
            class ExtrudeRectangularDto extends ExtrudeRectangularSharedDto {
                constructor(geometry?: JSCADEntity, height?: number, size?: number);
                geometry: JSCADEntity;
            }
            class ExtrudeRectangularPointsDto extends ExtrudeRectangularSharedDto {
                constructor(points?: Base.Point3[], height?: number, size?: number);
                points: Base.Point3[];
            }
            class ExtrudeRotateDto {
                constructor(polygon?: JSCADEntity, angle?: number, startAngle?: number, segments?: number);
                polygon: JSCADEntity;
                angle?: number | undefined;
                startAngle?: number | undefined;
                segments?: number | undefined;
            }
            class PolylineDto {
                constructor(polyline?: PolylinePropertiesDto);
                polyline: PolylinePropertiesDto;
            }
            class CurveDto {
                constructor(curve?: any);
                curve: any;
            }
            class PointsDto {
                constructor(points?: (Base.Point2 | Base.Point3)[]);
                points: (Base.Point2 | Base.Point3)[];
            }
            class PathDto {
                constructor(path?: JSCADEntity);
                path: JSCADEntity;
            }
            class PathFromPointsDto {
                constructor(points?: Base.Point2[], closed?: boolean);
                points: Base.Point2[];
                closed?: boolean | undefined;
            }
            class PathsFromPointsDto {
                constructor(pointsLists?: Base.Point3[][] | Base.Point2[][]);
                pointsLists: Base.Point3[][] | Base.Point2[][];
            }
            class PathFromPolylineDto {
                constructor(polyline?: PolylinePropertiesDto, closed?: boolean);
                polyline: PolylinePropertiesDto;
                closed?: boolean | undefined;
            }
            class PathAppendPointsDto {
                constructor(points?: Base.Point2[], path?: JSCADEntity);
                points: Base.Point2[];
                path: JSCADEntity;
            }
            class PathAppendPolylineDto {
                constructor(polyline?: PolylinePropertiesDto, path?: JSCADEntity);
                polyline: PolylinePropertiesDto;
                path: JSCADEntity;
            }
            class PathAppendArcDto {
                constructor(path?: JSCADEntity, endPoint?: Base.Point2, xAxisRotation?: number, clockwise?: boolean, large?: boolean, segments?: number, radiusX?: number, radiusY?: number);
                path: JSCADEntity;
                endPoint?: Base.Point2 | undefined;
                xAxisRotation?: number | undefined;
                clockwise?: boolean | undefined;
                large?: boolean | undefined;
                segments?: number | undefined;
                radiusX?: number | undefined;
                radiusY?: number | undefined;
            }
            class CircleDto {
                constructor(center?: Base.Point2, radius?: number, segments?: number);
                center?: Base.Point2 | undefined;
                radius?: number | undefined;
                segments?: number | undefined;
            }
            class EllipseDto {
                constructor(center?: Base.Point2, radius?: Base.Point2, segments?: number);
                center?: Base.Point2 | undefined;
                radius?: Base.Point2 | undefined;
                segments?: number | undefined;
            }
            class SquareDto {
                constructor(center?: Base.Point2, size?: number);
                center?: Base.Point2 | undefined;
                size?: number | undefined;
            }
            class RectangleDto {
                constructor(center?: Base.Point2, width?: number, length?: number);
                center?: Base.Point2 | undefined;
                width?: number | undefined;
                length?: number | undefined;
            }
            class RoundedRectangleDto {
                constructor(center?: Base.Point2, roundRadius?: number, segments?: number, width?: number, length?: number);
                center?: Base.Point2 | undefined;
                roundRadius?: number | undefined;
                segments?: number | undefined;
                width?: number | undefined;
                length?: number | undefined;
            }
            class StarDto {
                constructor(center?: Base.Point2, vertices?: number, density?: number, outerRadius?: number, innerRadius?: number, startAngle?: number);
                center?: Base.Point2 | undefined;
                vertices?: number | undefined;
                density?: number | undefined;
                outerRadius?: number | undefined;
                innerRadius?: number | undefined;
                startAngle?: number | undefined;
            }
            class CubeDto {
                constructor(center?: Base.Point3, size?: number);
                center?: Base.Point3 | undefined;
                size?: number | undefined;
            }
            class CubeCentersDto {
                constructor(centers?: Base.Point3[], size?: number);
                centers: Base.Point3[];
                size?: number | undefined;
            }
            abstract class CuboidSharedDto {
                width?: number | undefined;
                length?: number | undefined;
                height?: number | undefined;
            }
            class CuboidDto extends CuboidSharedDto {
                constructor(center?: Base.Point3, width?: number, length?: number, height?: number);
                center?: Base.Point3 | undefined;
            }
            class CuboidCentersDto extends CuboidSharedDto {
                constructor(centers?: Base.Point3[], width?: number, length?: number, height?: number);
                centers: Base.Point3[];
            }
            abstract class RoundedCuboidSharedDto {
                roundRadius?: number | undefined;
                width?: number | undefined;
                length?: number | undefined;
                height?: number | undefined;
                segments?: number | undefined;
            }
            class RoundedCuboidDto extends RoundedCuboidSharedDto {
                constructor(center?: Base.Point3, roundRadius?: number, width?: number, length?: number, height?: number, segments?: number);
                center?: Base.Point3 | undefined;
            }
            class RoundedCuboidCentersDto extends RoundedCuboidSharedDto {
                constructor(centers?: Base.Point3[], roundRadius?: number, width?: number, length?: number, height?: number, segments?: number);
                centers: Base.Point3[];
            }
            class CylidnerEllipticDto {
                constructor(center?: Base.Point3, height?: number, startRadius?: Base.Point2, endRadius?: Base.Point2, segments?: number);
                center?: Base.Point3 | undefined;
                height?: number | undefined;
                startRadius?: Base.Vector2 | undefined;
                endRadius?: Base.Vector2 | undefined;
                segments?: number | undefined;
            }
            class CylidnerCentersEllipticDto {
                constructor(centers?: Base.Point3[], height?: number, startRadius?: Base.Point2, endRadius?: Base.Point2, segments?: number);
                centers: Base.Point3[];
                height?: number | undefined;
                startRadius?: Base.Point2 | undefined;
                endRadius?: Base.Point2 | undefined;
                segments?: number | undefined;
            }
            abstract class CylinderSharedDto {
                height?: number | undefined;
                radius?: number | undefined;
                segments?: number | undefined;
            }
            class CylidnerDto extends CylinderSharedDto {
                constructor(center?: Base.Point3, height?: number, radius?: number, segments?: number);
                center?: Base.Point3 | undefined;
            }
            abstract class RoundedCylinderSharedDto {
                roundRadius?: number | undefined;
                height?: number | undefined;
                radius?: number | undefined;
                segments?: number | undefined;
            }
            class RoundedCylidnerDto extends RoundedCylinderSharedDto {
                constructor(center?: Base.Point3, roundRadius?: number, height?: number, radius?: number, segments?: number);
                center?: Base.Point3 | undefined;
            }
            abstract class EllipsoidSharedDto {
                radius?: Base.Point3 | undefined;
                segments?: number | undefined;
            }
            class EllipsoidDto extends EllipsoidSharedDto {
                constructor(center?: Base.Point3, radius?: Base.Point3, segments?: number);
                center?: Base.Point3 | undefined;
            }
            class EllipsoidCentersDto extends EllipsoidSharedDto {
                constructor(centers?: Base.Point3[], radius?: Base.Point3, segments?: number);
                centers: Base.Point3[];
            }
            abstract class GeodesicSphereSharedDto {
                radius?: number | undefined;
                frequency?: number | undefined;
            }
            class GeodesicSphereDto extends GeodesicSphereSharedDto {
                constructor(center?: Base.Point3, radius?: number, frequency?: number);
                center?: Base.Point3 | undefined;
            }
            class GeodesicSphereCentersDto extends GeodesicSphereSharedDto {
                constructor(centers?: Base.Point3[], radius?: number, frequency?: number);
                centers: Base.Point3[];
            }
            class CylidnerCentersDto extends CylinderSharedDto {
                constructor(centers?: Base.Point3[], height?: number, radius?: number, segments?: number);
                centers: Base.Point3[];
            }
            class RoundedCylidnerCentersDto extends RoundedCylinderSharedDto {
                constructor(centers?: Base.Point3[], roundRadius?: number, height?: number, radius?: number, segments?: number);
                centers: Base.Point3[];
            }
            abstract class SphereSharedDto {
                radius?: number | undefined;
                segments?: number | undefined;
            }
            class SphereDto extends SphereSharedDto {
                constructor(center?: Base.Point3, radius?: number, segments?: number);
                center?: Base.Point3 | undefined;
            }
            class SphereCentersDto extends SphereSharedDto {
                constructor(centers?: Base.Point3[], radius?: number, segments?: number);
                centers: Base.Point3[];
            }
            class TorusDto {
                constructor(center?: Base.Point3, innerRadius?: number, outerRadius?: number, innerSegments?: number, outerSegments?: number, innerRotation?: number, outerRotation?: number, startAngle?: number);
                center?: Base.Point3 | undefined;
                innerRadius?: number | undefined;
                outerRadius?: number | undefined;
                innerSegments?: number | undefined;
                outerSegments?: number | undefined;
                innerRotation?: number | undefined;
                outerRotation?: number | undefined;
                startAngle?: number | undefined;
            }
            class TextDto {
                constructor(text?: string, segments?: number, xOffset?: number, yOffset?: number, height?: number, lineSpacing?: number, letterSpacing?: number, align?: jscadTextAlignEnum, extrudeOffset?: number);
                text?: string | undefined;
                segments?: number | undefined;
                xOffset?: number | undefined;
                yOffset?: number | undefined;
                height?: number | undefined;
                lineSpacing?: number | undefined;
                letterSpacing?: number | undefined;
                align?: jscadTextAlignEnum | undefined;
                extrudeOffset?: number | undefined;
            }
            class CylinderTextDto {
                constructor(text?: string, extrusionHeight?: number, extrusionSize?: number, segments?: number, xOffset?: number, yOffset?: number, height?: number, lineSpacing?: number, letterSpacing?: number, align?: jscadTextAlignEnum, extrudeOffset?: number);
                text?: string | undefined;
                extrusionHeight?: number | undefined;
                extrusionSize?: number | undefined;
                segments?: number | undefined;
                xOffset?: number | undefined;
                yOffset?: number | undefined;
                height?: number | undefined;
                lineSpacing?: number | undefined;
                letterSpacing?: number | undefined;
                align?: jscadTextAlignEnum | undefined;
                extrudeOffset?: number | undefined;
            }
            class SphereTextDto {
                constructor(text?: string, radius?: number, segments?: number, xOffset?: number, yOffset?: number, height?: number, lineSpacing?: number, letterSpacing?: number, align?: jscadTextAlignEnum, extrudeOffset?: number);
                text?: string | undefined;
                radius?: number | undefined;
                segments?: number | undefined;
                xOffset?: number | undefined;
                yOffset?: number | undefined;
                height?: number | undefined;
                lineSpacing?: number | undefined;
                letterSpacing?: number | undefined;
                align?: jscadTextAlignEnum | undefined;
                extrudeOffset?: number | undefined;
            }
            class FromPolygonPoints {
                constructor(polygonPoints?: Base.Point3[][]);
                polygonPoints: Base.Point3[][];
            }
        }
        declare namespace Manifold {
            type ManifoldPointer = {
                hash: number;
                type: "manifold-shape";
            };
            type CrossSectionPointer = {
                hash: number;
                type: "manifold-shape";
            };
            type MeshPointer = {
                hash: number;
                type: "manifold-shape";
            };
            enum fillRuleEnum {
                evenOdd = "EvenOdd",
                nonZero = "NonZero",
                positive = "Positive",
                negative = "Negative"
            }
            enum manifoldJoinTypeEnum {
                square = "Square",
                round = "Round",
                miter = "Miter",
                bevel = "Bevel"
            }
            class DecomposedManifoldMeshDto {
                numProp: number;
                vertProperties: Float32Array;
                triVerts: Uint32Array;
                mergeFromVert?: Uint32Array | undefined;
                mergeToVert?: Uint32Array | undefined;
                runIndex?: Uint32Array | undefined;
                runOriginalID?: Uint32Array | undefined;
                runTransform?: Float32Array | undefined;
                faceID?: Uint32Array | undefined;
                halfedgeTangent?: Float32Array | undefined;
            }
            class DrawManifoldOrCrossSectionDto<T, M> {
                constructor(manifoldOrCrossSection?: T, faceOpacity?: number, faceMaterial?: M, faceColour?: Base.Color, crossSectionColour?: Base.Color, crossSectionWidth?: number, crossSectionOpacity?: number, computeNormals?: boolean, drawTwoSided?: boolean, backFaceColour?: Base.Color, backFaceOpacity?: number, minSharpAngle?: number);
                manifoldOrCrossSection?: T | undefined;
                faceOpacity?: number | undefined;
                faceMaterial?: M | undefined;
                faceColour?: Base.Color | undefined;
                crossSectionColour?: Base.Color | undefined;
                crossSectionWidth?: number | undefined;
                crossSectionOpacity?: number | undefined;
                computeNormals?: boolean | undefined;
                minSharpAngle?: number | undefined;
                drawTwoSided?: boolean | undefined;
                backFaceColour?: Base.Color | undefined;
                backFaceOpacity?: number | undefined;
            }
            class DrawManifoldsOrCrossSectionsDto<T, M> {
                constructor(manifoldsOrCrossSections?: T[], faceOpacity?: number, faceMaterial?: M, faceColour?: Base.Color, crossSectionColour?: Base.Color, crossSectionWidth?: number, crossSectionOpacity?: number, computeNormals?: boolean, drawTwoSided?: boolean, backFaceColour?: Base.Color, backFaceOpacity?: number, minSharpAngle?: number);
                manifoldsOrCrossSections?: T[] | undefined;
                faceMaterial?: M | undefined;
                faceColour?: Base.Color | undefined;
                faceOpacity?: number | undefined;
                crossSectionColour?: Base.Color | undefined;
                crossSectionWidth?: number | undefined;
                crossSectionOpacity?: number | undefined;
                computeNormals?: boolean | undefined;
                minSharpAngle?: number | undefined;
                drawTwoSided?: boolean | undefined;
                backFaceColour?: Base.Color | undefined;
                backFaceOpacity?: number | undefined;
            }
            class CreateFromMeshDto {
                constructor(mesh?: DecomposedManifoldMeshDto);
                mesh: DecomposedManifoldMeshDto;
            }
            class FromPolygonPointsDto {
                constructor(polygonPoints?: Base.Point3[][]);
                polygonPoints: Base.Point3[][];
            }
            class CrossSectionFromPolygonPointsDto {
                constructor(points?: Base.Point3[], fillRule?: fillRuleEnum, removeDuplicates?: boolean, tolerance?: number);
                points: Base.Point3[];
                fillRule?: fillRuleEnum | undefined;
                removeDuplicates?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class CrossSectionFromPolygonsPointsDto {
                constructor(polygonPoints?: Base.Point3[][], fillRule?: fillRuleEnum, removeDuplicates?: boolean, tolerance?: number);
                polygonPoints: Base.Point3[][];
                fillRule?: fillRuleEnum | undefined;
                removeDuplicates?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class CubeDto {
                constructor(center?: boolean, size?: number);
                center?: boolean | undefined;
                size?: number | undefined;
            }
            class CreateContourSectionDto {
                constructor(polygons?: Base.Vector2[][], fillRule?: fillRuleEnum);
                polygons: Base.Vector2[][];
                fillRule?: fillRuleEnum | undefined;
            }
            class SquareDto {
                constructor(center?: boolean, size?: number);
                center?: boolean | undefined;
                size?: number | undefined;
            }
            class SphereDto {
                constructor(radius?: number, circularSegments?: number);
                radius?: number | undefined;
                circularSegments?: number | undefined;
            }
            class CylinderDto {
                constructor(height?: number, radiusLow?: number, radiusHigh?: number, circularSegments?: number, center?: boolean);
                height?: number | undefined;
                radiusLow?: number | undefined;
                radiusHigh?: number | undefined;
                circularSegments?: number | undefined;
                center?: boolean | undefined;
            }
            class CircleDto {
                constructor(radius?: number, circularSegments?: number);
                radius?: number | undefined;
                circularSegments?: number | undefined;
            }
            class RectangleDto {
                constructor(length?: number, height?: number, center?: boolean);
                length?: number | undefined;
                height?: number | undefined;
                center?: boolean | undefined;
            }
            class ManifoldDto<T> {
                constructor(manifold?: T);
                manifold: T;
            }
            class CalculateNormalsDto<T> {
                constructor(manifold?: T, normalIdx?: number, minSharpAngle?: number);
                manifold: T;
                normalIdx?: number | undefined;
                minSharpAngle?: number | undefined;
            }
            class CalculateCurvatureDto<T> {
                constructor(manifold?: T);
                manifold: T;
                gaussianIdx?: number | undefined;
                meanIdx?: number | undefined;
            }
            class CountDto {
                constructor(count?: number);
                count: number;
            }
            class ManifoldsMinGapDto<T> {
                constructor(manifold1?: T, manifold2?: T, searchLength?: number);
                manifold1: T;
                manifold2: T;
                searchLength?: number | undefined;
            }
            class RayCastDto<T> {
                constructor(manifold?: T, origin?: Base.Point3, endpoint?: Base.Point3);
                manifold: T;
                origin?: Base.Point3 | undefined;
                endpoint?: Base.Point3 | undefined;
            }
            type RayHit = {
                faceID: number;
                distance: number;
                position: Base.Point3;
                normal: Base.Vector3;
            };
            class ManifoldRefineToleranceDto<T> {
                constructor(manifold?: T, tolerance?: number);
                manifold: T;
                tolerance?: number | undefined;
            }
            class ManifoldRefineLengthDto<T> {
                constructor(manifold?: T, length?: number);
                manifold: T;
                length?: number | undefined;
            }
            class ManifoldRefineDto<T> {
                constructor(manifold?: T, number?: number);
                manifold: T;
                number?: number | undefined;
            }
            class ManifoldSmoothByNormalsDto<T> {
                constructor(manifold?: T, normalIdx?: number);
                manifold: T;
                normalIdx?: number | undefined;
            }
            class ManifoldSimplifyDto<T> {
                constructor(manifold?: T, tolerance?: number);
                manifold: T;
                tolerance?: number | undefined;
            }
            class ManifoldSetPropertiesDto<T> {
                constructor(manifold?: T, numProp?: number, propFunc?: (newProp: number[], position: Base.Vector3, oldProp: number[]) => void);
                manifold: T;
                numProp?: number | undefined;
                propFunc: (newProp: number[], position: Base.Vector3, oldProp: number[]) => void;
            }
            class ManifoldSmoothOutDto<T> {
                constructor(manifold?: T, minSharpAngle?: number, minSmoothness?: number);
                manifold: T;
                minSharpAngle?: number | undefined;
                minSmoothness?: number | undefined;
            }
            class HullPointsDto<T> {
                constructor(points?: T);
                points: T;
            }
            class SliceDto<T> {
                constructor(manifold?: T);
                manifold: T;
                height?: number | undefined;
            }
            class MeshDto<T> {
                constructor(mesh?: T);
                mesh: T;
            }
            class MeshVertexIndexDto<T> {
                constructor(mesh?: T, vertexIndex?: number);
                mesh: T;
                vertexIndex?: number | undefined;
            }
            class MeshTriangleRunIndexDto<T> {
                constructor(mesh?: T, triangleRunIndex?: number);
                mesh: T;
                triangleRunIndex?: number | undefined;
            }
            class MeshHalfEdgeIndexDto<T> {
                constructor(mesh?: T, halfEdgeIndex?: number);
                mesh: T;
                halfEdgeIndex?: number | undefined;
            }
            class MeshTriangleIndexDto<T> {
                constructor(mesh?: T, triangleIndex?: number);
                mesh: T;
                triangleIndex?: number | undefined;
            }
            class CrossSectionDto<T> {
                constructor(crossSection?: T);
                crossSection: T;
            }
            class CrossSectionsDto<T> {
                constructor(crossSections?: T[]);
                crossSections: T[];
            }
            class ExtrudeDto<T> {
                constructor(crossSection?: T);
                crossSection: T;
                height?: number | undefined;
                nDivisions?: number | undefined;
                twistDegrees?: number | undefined;
                scaleTopX?: number | undefined;
                scaleTopY?: number | undefined;
                center?: boolean | undefined;
            }
            class RevolveDto<T> {
                constructor(crossSection?: T, revolveDegrees?: number, matchProfile?: boolean, circularSegments?: number);
                crossSection: T;
                revolveDegrees?: number | undefined;
                matchProfile?: boolean | undefined;
                circularSegments?: number | undefined;
            }
            class LoftDto<T> {
                constructor(crossSections?: T[], frames?: Base.TransformMatrix[]);
                crossSections: T[];
                frames: Base.TransformMatrix[];
            }
            class SweepDto<T> {
                constructor(crossSection?: T, path?: Base.Point3[], cornerRadius?: number, circularSegments?: number, xDirection?: Base.Vector3);
                crossSection: T;
                path: Base.Point3[];
                cornerRadius?: number | undefined;
                circularSegments?: number | undefined;
                xDirection?: Base.Vector3 | undefined;
            }
            class OffsetDto<T> {
                constructor(crossSection?: T, delta?: number, joinType?: manifoldJoinTypeEnum, miterLimit?: number, circularSegments?: number);
                crossSection: T;
                delta?: number | undefined;
                joinType?: manifoldJoinTypeEnum | undefined;
                miterLimit?: number | undefined;
                circularSegments?: number | undefined;
            }
            class SimplifyDto<T> {
                constructor(crossSection?: T, epsilon?: number);
                crossSection: T;
                epsilon?: number | undefined;
            }
            class ComposeDto<T> {
                constructor(polygons?: T);
                polygons: T;
            }
            class MirrorCrossSectionDto<T> {
                constructor(crossSection?: T, normal?: Base.Vector2);
                crossSection: T;
                normal?: Base.Vector2 | undefined;
            }
            class Scale2DCrossSectionDto<T> {
                constructor(crossSection?: T, vector?: Base.Vector2);
                crossSection: T;
                vector?: Base.Vector2 | undefined;
            }
            class TranslateCrossSectionDto<T> {
                constructor(crossSection?: T, vector?: Base.Vector2);
                crossSection: T;
                vector: Base.Vector2;
            }
            class RotateCrossSectionDto<T> {
                constructor(crossSection?: T, degrees?: number);
                crossSection: T;
                degrees?: number | undefined;
            }
            class ScaleCrossSectionDto<T> {
                constructor(crossSection?: T, factor?: number);
                crossSection: T;
                factor?: number | undefined;
            }
            class TranslateXYCrossSectionDto<T> {
                constructor(crossSection?: T, x?: number, y?: number);
                crossSection: T;
                x?: number | undefined;
                y?: number | undefined;
            }
            class TransformCrossSectionDto<T> {
                constructor(crossSection?: T, transform?: Base.TransformMatrix3x3);
                crossSection: T;
                transform: Base.TransformMatrix3x3;
            }
            class CrossSectionWarpDto<T> {
                constructor(crossSection?: T, warpFunc?: (vert: Base.Vector2) => void);
                crossSection: T;
                warpFunc: (vert: Base.Vector2) => void;
            }
            class MirrorDto<T> {
                constructor(manifold?: T, normal?: Base.Vector3);
                manifold: T;
                normal?: Base.Vector3 | undefined;
            }
            class Scale3DDto<T> {
                constructor(manifold?: T, vector?: Base.Vector3);
                manifold: T;
                vector?: Base.Vector3 | undefined;
            }
            class TranslateDto<T> {
                constructor(manifold?: T, vector?: Base.Vector3);
                manifold: T;
                vector: Base.Vector3;
            }
            class TranslateByVectorsDto<T> {
                constructor(manifold?: T, vectors?: Base.Vector3[]);
                manifold: T;
                vectors: Base.Vector3[];
            }
            class RotateDto<T> {
                constructor(manifold?: T, vector?: Base.Vector3);
                manifold: T;
                vector: Base.Vector3;
            }
            class RotateXYZDto<T> {
                constructor(manifold?: T, x?: number, y?: number, z?: number);
                manifold: T;
                x?: number | undefined;
                y?: number | undefined;
                z?: number | undefined;
            }
            class ScaleDto<T> {
                constructor(manifold?: T, factor?: number);
                manifold: T;
                factor?: number | undefined;
            }
            class TranslateXYZDto<T> {
                constructor(manifold?: T, x?: number, y?: number, z?: number);
                manifold: T;
                x?: number | undefined;
                y?: number | undefined;
                z?: number | undefined;
            }
            class TransformDto<T> {
                constructor(manifold?: T, transform?: Base.TransformMatrix);
                manifold: T;
                transform: Base.TransformMatrix;
            }
            class TransformsDto<T> {
                constructor(manifold?: T, transforms?: Base.TransformMatrixes);
                manifold: T;
                transforms: Base.TransformMatrixes;
            }
            class ManifoldWarpDto<T> {
                constructor(manifold?: T, warpFunc?: (vert: Base.Vector3) => void);
                manifold: T;
                warpFunc: (vert: Base.Vector3) => void;
            }
            class TwoCrossSectionsDto<T> {
                constructor(crossSection1?: T, crossSection2?: T);
                crossSection1: T;
                crossSection2: T;
            }
            class TwoManifoldsDto<T> {
                constructor(manifold1?: T, manifold2?: T);
                manifold1: T;
                manifold2: T;
            }
            class SplitManifoldsDto<T> {
                constructor(manifoldToSplit?: T, manifoldCutter?: T);
                manifoldToSplit: T;
                manifoldCutter: T;
            }
            class TrimByPlaneDto<T> {
                constructor(manifold?: T, normal?: Base.Vector3, originOffset?: number);
                manifold: T;
                normal?: Base.Vector3 | undefined;
                originOffset?: number | undefined;
            }
            class SplitByPlaneDto<T> {
                constructor(manifold?: T, normal?: Base.Vector3, originOffset?: number);
                manifold: T;
                normal?: Base.Vector3 | undefined;
                originOffset?: number | undefined;
            }
            class SplitByPlaneOnOffsetsDto<T> {
                constructor(manifold?: T, normal?: Base.Vector3, originOffsets?: number[]);
                manifold: T;
                normal?: Base.Vector3 | undefined;
                originOffsets?: number[] | undefined;
            }
            class ManifoldsDto<T> {
                constructor(manifolds?: T[]);
                manifolds: T[];
            }
            class ManifoldToMeshDto<T> {
                constructor(manifold?: T, normalIdx?: number);
                manifold: T;
                normalIdx?: number | undefined;
            }
            class ManifoldsToMeshesDto<T> {
                constructor(manifolds?: T[], normalIdx?: number[]);
                manifolds: T[];
                normalIdx?: number[] | undefined;
            }
            class DecomposeManifoldOrCrossSectionDto<T> {
                constructor(manifoldOrCrossSection?: T, normalIdx?: number, minSharpAngle?: number);
                manifoldOrCrossSection: T;
                normalIdx?: number | undefined;
                minSharpAngle?: number | undefined;
            }
            class ManifoldOrCrossSectionDto<T> {
                constructor(manifoldOrCrossSection?: T);
                manifoldOrCrossSection: T;
            }
            class ManifoldsOrCrossSectionsDto<T> {
                constructor(manifoldsOrCrossSections?: T[]);
                manifoldsOrCrossSections: T[];
            }
            class DecomposeManifoldsOrCrossSectionsDto<T> {
                constructor(manifoldsOrCrossSections?: T[], normalIdx?: number[], minSharpAngle?: number);
                manifoldsOrCrossSections: T[];
                normalIdx?: number[] | undefined;
                minSharpAngle?: number | undefined;
            }
            class BuildRecipeDto {
                constructor(recipe?: Base.Recipe, circularSegments?: number, adjustZtoY?: boolean, emptyWhenFailed?: boolean, upAxis?: Base.upAxisConversionEnum);
                recipe: Base.Recipe;
                circularSegments?: number | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustZtoY?: boolean | undefined;
                emptyWhenFailed?: boolean | undefined;
            }
            class RecipeSurfaceMeshesDto {
                constructor(recipe?: Base.Recipe, roots?: number[], adjustZtoY?: boolean, upAxis?: Base.upAxisConversionEnum);
                recipe: Base.Recipe;
                roots?: number[] | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustZtoY?: boolean | undefined;
            }
            class BuildRecipeMeshesDto {
                constructor(recipe?: Base.Recipe, circularSegments?: number, adjustZtoY?: boolean, emptyWhenFailed?: boolean, minSharpAngle?: number, upAxis?: Base.upAxisConversionEnum);
                recipe: Base.Recipe;
                circularSegments?: number | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustZtoY?: boolean | undefined;
                emptyWhenFailed?: boolean | undefined;
                minSharpAngle?: number | undefined;
            }
            class RecipeMeshPlacementDto {
                mesh: number;
                matrix: Base.TransformMatrix;
                tag: Record<string, Base.RecipeTagValue>;
                group?: number | undefined;
            }
            class RecipeMeshesDto {
                meshes: DecomposedManifoldMeshDto[];
                placements: RecipeMeshPlacementDto[];
            }
        }
        declare namespace IFC {
            type IfcModelPointer = {
                hash: number;
                type: "ifc-model";
            };
            type IfcAttributeValue = IfcValue;
            enum lengthUnitEnum {
                millimetre = "millimetre",
                centimetre = "centimetre",
                metre = "metre"
            }
            enum wallAlignmentEnum {
                center = "center",
                left = "left",
                right = "right"
            }
            enum wallEndEnum {
                start = "start",
                end = "end",
                along = "along"
            }
            enum wallPredefinedTypeEnum {
                standard = "STANDARD",
                solidWall = "SOLIDWALL",
                partitioning = "PARTITIONING",
                shear = "SHEAR",
                parapet = "PARAPET",
                movable = "MOVABLE",
                plumbingWall = "PLUMBINGWALL",
                notDefined = "NOTDEFINED"
            }
            enum roofKindEnum {
                flat = "flat",
                monoPitch = "monoPitch",
                gable = "gable",
                hip = "hip"
            }
            enum memberPredefinedTypeEnum {
                brace = "BRACE",
                chord = "CHORD",
                collar = "COLLAR",
                member = "MEMBER",
                mullion = "MULLION",
                plate = "PLATE",
                post = "POST",
                purlin = "PURLIN",
                rafter = "RAFTER",
                stringer = "STRINGER",
                strut = "STRUT",
                stud = "STUD",
                notDefined = "NOTDEFINED"
            }
            enum elementAssemblyPredefinedTypeEnum {
                accessoryAssembly = "ACCESSORY_ASSEMBLY",
                arch = "ARCH",
                beamGrid = "BEAM_GRID",
                bracedFrame = "BRACED_FRAME",
                girder = "GIRDER",
                reinforcementUnit = "REINFORCEMENT_UNIT",
                rigidFrame = "RIGID_FRAME",
                slabField = "SLAB_FIELD",
                truss = "TRUSS",
                userDefined = "USERDEFINED",
                notDefined = "NOTDEFINED"
            }
            enum spacePredefinedTypeEnum {
                space = "SPACE",
                parking = "PARKING",
                gfa = "GFA",
                internal = "INTERNAL",
                external = "EXTERNAL",
                notDefined = "NOTDEFINED"
            }
            enum slabPredefinedTypeEnum {
                floor = "FLOOR",
                roof = "ROOF",
                landing = "LANDING",
                baseSlab = "BASESLAB",
                notDefined = "NOTDEFINED"
            }
            enum doorOperationEnum {
                singleSwingLeft = "SINGLE_SWING_LEFT",
                singleSwingRight = "SINGLE_SWING_RIGHT",
                doubleSwingLeft = "DOUBLE_SWING_LEFT",
                doubleSwingRight = "DOUBLE_SWING_RIGHT",
                slidingToLeft = "SLIDING_TO_LEFT",
                slidingToRight = "SLIDING_TO_RIGHT",
                foldingToLeft = "FOLDING_TO_LEFT",
                foldingToRight = "FOLDING_TO_RIGHT",
                revolving = "REVOLVING",
                rollingUp = "ROLLINGUP",
                notDefined = "NOTDEFINED"
            }
            enum doorHandleEnum {
                none = "none",
                lever = "lever",
                pullBar = "pullBar"
            }
            enum profileKindEnum {
                rectangle = "rectangle",
                circle = "circle",
                iShape = "iShape"
            }
            class ModelDto<T> {
                constructor(model?: T);
                model: T;
            }
            class CreateModelDto {
                constructor(name?: string, siteName?: string, buildingName?: string, lengthUnit?: lengthUnitEnum, seed?: string, author?: string, organization?: string);
                name?: string | undefined;
                siteName?: string | undefined;
                buildingName?: string | undefined;
                lengthUnit?: lengthUnitEnum | undefined;
                seed?: string | undefined;
                author?: string | undefined;
                organization?: string | undefined;
            }
            class ReadModelDto {
                constructor(data?: string | Uint8Array | ArrayBuffer);
                data: string | Uint8Array | ArrayBuffer;
            }
            class WriteModelDto<T> {
                constructor(model?: T, fileName?: string, timeStamp?: string);
                model: T;
                fileName?: string | undefined;
                timeStamp?: string | undefined;
            }
            class ElementsDto<T> {
                constructor(model?: T, type?: string, storey?: string);
                model: T;
                type?: string | undefined;
                storey?: string | undefined;
            }
            class ElementDto<T> {
                constructor(model?: T, element?: string);
                model: T;
                element: string;
            }
            class SetAttributeDto<T> {
                constructor(model?: T, element?: string, attribute?: string, value?: string | number | boolean);
                model: T;
                element: string;
                attribute?: string | undefined;
                value: string | number | boolean;
            }
            class GetAttributeDto<T> {
                constructor(model?: T, element?: string, attribute?: string);
                model: T;
                element: string;
                attribute?: string | undefined;
            }
            class GlobalIdOfDto<T> {
                constructor(model?: T, id?: string);
                model: T;
                id: string;
            }
            class MoveElementDto<T> {
                constructor(model?: T, element?: string, translation?: Base.Vector3, rotation?: number);
                model: T;
                element: string;
                translation?: Base.Vector3 | undefined;
                rotation?: number | undefined;
            }
            class AddStoreyDto<T> {
                constructor(model?: T, id?: string, name?: string, elevation?: number);
                model: T;
                id?: string | undefined;
                name?: string | undefined;
                elevation?: number | undefined;
            }
            class AddMaterialDto<T> {
                constructor(model?: T, name?: string, category?: string, color?: string, transparency?: number);
                model: T;
                name?: string | undefined;
                category?: string | undefined;
                color?: string | undefined;
                transparency?: number | undefined;
            }
            class MaterialLayerDto {
                constructor(material?: string, thickness?: number, name?: string);
                material?: string | undefined;
                thickness?: number | undefined;
                name?: string | undefined;
            }
            class AddLayerSetDto<T> {
                constructor(model?: T, name?: string, layers?: MaterialLayerDto[]);
                model: T;
                name?: string | undefined;
                layers: MaterialLayerDto[];
            }
            class StoreyInfoDto {
                globalId: string;
                name: string;
                elevation: number;
            }
            class SetStoreyElevationDto<T> {
                constructor(model?: T, storey?: string, elevation?: number);
                model: T;
                storey: string;
                elevation?: number | undefined;
            }
            class AddSpaceDto<T> {
                constructor(model?: T, storey?: string, id?: string, name?: string, longName?: string, outline?: Base.Point2[], height?: number, baseOffset?: number, predefinedType?: spacePredefinedTypeEnum);
                model: T;
                storey: string;
                id?: string | undefined;
                name?: string | undefined;
                longName?: string | undefined;
                outline: Base.Point2[];
                height?: number | undefined;
                baseOffset?: number | undefined;
                predefinedType?: spacePredefinedTypeEnum | undefined;
            }
            class SpacesDto<T> {
                constructor(model?: T, storey?: string);
                model: T;
                storey?: string | undefined;
            }
            class SpaceInfoDto {
                globalId: string;
                name: string;
                longName: string;
                storey: string;
                area: number;
                height: number;
            }
            class ElementInfoDto {
                globalId: string;
                type: string;
                name: string;
                storey: string;
            }
            class GeoreferenceDto {
                mapped: boolean;
                crs: string;
                eastings: number;
                northings: number;
                orthogonalHeight: number;
                xAxisAbscissa: number;
                xAxisOrdinate: number;
                scale: number;
                located: boolean;
                latitude: number;
                longitude: number;
                elevation: number;
            }
            class ModelSummaryDto {
                schema: string;
                editable: boolean;
                project: string;
                millimetresPerUnit: number;
                entities: number;
                storeys: StoreyInfoDto[];
                elementCounts: Record<string, number>;
            }
            class AddWallDto<T> {
                constructor(model?: T, storey?: string, id?: string, name?: string, start?: Base.Point2, end?: Base.Point2, height?: number, thickness?: number, layerSet?: string, alignment?: wallAlignmentEnum, baseOffset?: number, wallType?: string, predefinedType?: wallPredefinedTypeEnum);
                model: T;
                storey: string;
                id?: string | undefined;
                name?: string | undefined;
                start: Base.Point2;
                end: Base.Point2;
                height?: number | undefined;
                thickness?: number | undefined;
                layerSet?: string | undefined;
                alignment?: wallAlignmentEnum | undefined;
                baseOffset?: number | undefined;
                wallType?: string | undefined;
                predefinedType?: wallPredefinedTypeEnum | undefined;
            }
            class ConnectWallsDto<T> {
                constructor(model?: T, wall?: string, other?: string);
                model: T;
                wall: string;
                other: string;
            }
            class ClipWallDto<T> {
                constructor(model?: T, wall?: string, origin?: Base.Point3, normal?: Base.Vector3);
                model: T;
                wall: string;
                origin: Base.Point3;
                normal?: Base.Vector3 | undefined;
            }
            class ClipWallByRoofDto<T> {
                constructor(model?: T, wall?: string, roof?: string);
                model: T;
                wall: string;
                roof: string;
            }
            class AddWallTypeDto<T> {
                constructor(model?: T, id?: string, name?: string, layerSet?: string, predefinedType?: wallPredefinedTypeEnum);
                model: T;
                id?: string | undefined;
                name?: string | undefined;
                layerSet: string;
                predefinedType?: wallPredefinedTypeEnum | undefined;
            }
            class WallDto<T> {
                constructor(model?: T, wall?: string);
                model: T;
                wall: string;
            }
            class EditWallDto<T> {
                constructor(model?: T, wall?: string, start?: Base.Point2, end?: Base.Point2, height?: number, baseOffset?: number, thickness?: number, layerSet?: string, alignment?: wallAlignmentEnum);
                model: T;
                wall: string;
                start?: Base.Point2 | undefined;
                end?: Base.Point2 | undefined;
                height?: number | undefined;
                baseOffset?: number | undefined;
                thickness?: number | undefined;
                layerSet?: string | undefined;
                alignment?: wallAlignmentEnum | undefined;
            }
            class WallJoinInfoDto {
                other: string;
                at: wallEndEnum;
                otherAt: wallEndEnum;
            }
            class WallParametersDto {
                globalId: string;
                name: string;
                storey: string;
                start: Base.Point2;
                end: Base.Point2;
                height: number;
                baseOffset: number;
                thickness: number;
                offset: number;
                alignment: wallAlignmentEnum | "";
                layerSet: string;
                wallType: string;
                joins: WallJoinInfoDto[];
                openings: string[];
                clippings: number;
            }
            class AddOpeningDto<T> {
                constructor(model?: T, wall?: string, id?: string, name?: string, offset?: number, sill?: number, width?: number, height?: number);
                model: T;
                wall: string;
                id?: string | undefined;
                name?: string | undefined;
                offset?: number | undefined;
                sill?: number | undefined;
                width?: number | undefined;
                height?: number | undefined;
            }
            class EditOpeningDto<T> {
                constructor(model?: T, opening?: string, offset?: number, sill?: number, width?: number, height?: number);
                model: T;
                opening: string;
                offset?: number | undefined;
                sill?: number | undefined;
                width?: number | undefined;
                height?: number | undefined;
            }
            class AddSlabOpeningDto<T> {
                constructor(model?: T, slab?: string, id?: string, name?: string, outline?: Base.Point2[]);
                model: T;
                slab: string;
                id?: string | undefined;
                name?: string | undefined;
                outline: Base.Point2[];
            }
            class AddDoorTypeDto<T> {
                constructor(model?: T, id?: string, name?: string, width?: number, height?: number, liningThickness?: number, liningDepth?: number, panelThickness?: number, operation?: doorOperationEnum, liningMaterial?: string, panelMaterial?: string, handle?: doorHandleEnum, handleMaterial?: string);
                model: T;
                id?: string | undefined;
                name?: string | undefined;
                width?: number | undefined;
                height?: number | undefined;
                liningThickness?: number | undefined;
                liningDepth?: number | undefined;
                panelThickness?: number | undefined;
                operation?: doorOperationEnum | undefined;
                liningMaterial?: string | undefined;
                panelMaterial?: string | undefined;
                handle?: doorHandleEnum | undefined;
                handleMaterial?: string | undefined;
            }
            class AddWindowTypeDto<T> {
                constructor(model?: T, id?: string, name?: string, width?: number, height?: number, frameThickness?: number, frameDepth?: number, glassThickness?: number, frameMaterial?: string, glassMaterial?: string);
                model: T;
                id?: string | undefined;
                name?: string | undefined;
                width?: number | undefined;
                height?: number | undefined;
                frameThickness?: number | undefined;
                frameDepth?: number | undefined;
                glassThickness?: number | undefined;
                frameMaterial?: string | undefined;
                glassMaterial?: string | undefined;
            }
            class AddDoorDto<T> {
                constructor(model?: T, wall?: string, doorType?: string, id?: string, name?: string, offset?: number, sill?: number);
                model: T;
                wall: string;
                doorType: string;
                id?: string | undefined;
                name?: string | undefined;
                offset?: number | undefined;
                sill?: number | undefined;
            }
            class AddWindowDto<T> {
                constructor(model?: T, wall?: string, windowType?: string, id?: string, name?: string, offset?: number, sill?: number);
                model: T;
                wall: string;
                windowType: string;
                id?: string | undefined;
                name?: string | undefined;
                offset?: number | undefined;
                sill?: number | undefined;
            }
            class AddSlabDto<T> {
                constructor(model?: T, storey?: string, id?: string, name?: string, outline?: Base.Point2[], holes?: Base.Point2[][], thickness?: number, layerSet?: string, topOffset?: number, predefinedType?: slabPredefinedTypeEnum);
                model: T;
                storey: string;
                id?: string | undefined;
                name?: string | undefined;
                outline: Base.Point2[];
                holes?: Base.Point2[][] | undefined;
                thickness?: number | undefined;
                layerSet?: string | undefined;
                topOffset?: number | undefined;
                predefinedType?: slabPredefinedTypeEnum | undefined;
            }
            abstract class MemberSharedDto<T> {
                model: T;
                storey: string;
                id?: string | undefined;
                name?: string | undefined;
                profile?: profileKindEnum | undefined;
                width?: number | undefined;
                depth?: number | undefined;
                radius?: number | undefined;
                webThickness?: number | undefined;
                flangeThickness?: number | undefined;
                rotation?: number | undefined;
                material?: string | undefined;
            }
            class AddColumnDto<T> extends MemberSharedDto<T> {
                constructor(model?: T, storey?: string, position?: Base.Point2, height?: number, baseOffset?: number, id?: string, name?: string, profile?: profileKindEnum, width?: number, depth?: number, radius?: number, webThickness?: number, flangeThickness?: number, rotation?: number, material?: string);
                position?: Base.Point2 | undefined;
                height?: number | undefined;
                baseOffset?: number | undefined;
            }
            class AddBeamDto<T> extends MemberSharedDto<T> {
                constructor(model?: T, storey?: string, start?: Base.Point3, end?: Base.Point3, id?: string, name?: string, profile?: profileKindEnum, width?: number, depth?: number, radius?: number, webThickness?: number, flangeThickness?: number, rotation?: number, material?: string);
                start: Base.Point3;
                end: Base.Point3;
            }
            class AddMemberDto<T> extends MemberSharedDto<T> {
                constructor(model?: T, storey?: string, start?: Base.Point3, end?: Base.Point3, id?: string, name?: string, profile?: profileKindEnum, width?: number, depth?: number, radius?: number, webThickness?: number, flangeThickness?: number, rotation?: number, material?: string, predefinedType?: memberPredefinedTypeEnum);
                start: Base.Point3;
                end: Base.Point3;
                predefinedType?: memberPredefinedTypeEnum | undefined;
            }
            class AddRoofDto<T> {
                constructor(model?: T, storey?: string, id?: string, name?: string, outline?: Base.Point2[], kind?: roofKindEnum, pitch?: number, thickness?: number, layerSet?: string, overhang?: number, baseOffset?: number);
                model: T;
                storey: string;
                id?: string | undefined;
                name?: string | undefined;
                outline: Base.Point2[];
                kind?: roofKindEnum | undefined;
                pitch?: number | undefined;
                thickness?: number | undefined;
                layerSet?: string | undefined;
                overhang?: number | undefined;
                baseOffset?: number | undefined;
            }
            class AddAssemblyDto<T> {
                constructor(model?: T, parts?: string[], id?: string, name?: string, predefinedType?: elementAssemblyPredefinedTypeEnum, objectType?: string);
                model: T;
                parts: string[];
                id?: string | undefined;
                name?: string | undefined;
                predefinedType?: elementAssemblyPredefinedTypeEnum | undefined;
                objectType?: string | undefined;
            }
            class AddTerrainDto<T> {
                constructor(model?: T, id?: string, name?: string, outline?: Base.Point2[], holes?: Base.Point2[][], depth?: number, elevation?: number, material?: string);
                model: T;
                id?: string | undefined;
                name?: string | undefined;
                outline: Base.Point2[];
                holes?: Base.Point2[][] | undefined;
                depth?: number | undefined;
                elevation?: number | undefined;
                material?: string | undefined;
            }
            class AddTreeDto<T> {
                constructor(model?: T, id?: string, name?: string, species?: string, position?: Base.Point2, elevation?: number, height?: number, crownRadius?: number, trunkRadius?: number, crownMaterial?: string, trunkMaterial?: string);
                model: T;
                id?: string | undefined;
                name?: string | undefined;
                species?: string | undefined;
                position?: Base.Point2 | undefined;
                elevation?: number | undefined;
                height?: number | undefined;
                crownRadius?: number | undefined;
                trunkRadius?: number | undefined;
                crownMaterial?: string | undefined;
                trunkMaterial?: string | undefined;
            }
            abstract class ElementSharedDto<T> {
                model: T;
                storey: string;
                id?: string | undefined;
                name?: string | undefined;
                type?: string | undefined;
                predefinedType?: string | undefined;
                objectType?: string | undefined;
                position?: Base.Point3 | undefined;
                rotation?: number | undefined;
                material?: string | undefined;
            }
            class AddElementDto<T> extends ElementSharedDto<T> {
                constructor(model?: T, storey?: string, body?: Base.Recipe, id?: string, name?: string, type?: string, predefinedType?: string, objectType?: string, position?: Base.Point3, rotation?: number, material?: string);
                body: Base.Recipe;
            }
            class AddShapeElementDto<T, S> extends ElementSharedDto<T> {
                constructor(model?: T, storey?: string, shape?: S, millimetresPerUnit?: number, id?: string, name?: string, type?: string, predefinedType?: string, objectType?: string, position?: Base.Point3, rotation?: number, material?: string);
                shape: S;
                millimetresPerUnit?: number | undefined;
            }
            class PropertyDto {
                constructor(name?: string, value?: string | number | boolean, type?: string);
                name?: string | undefined;
                value: string | number | boolean;
                type?: string | undefined;
            }
            class AddPropertySetDto<T> {
                constructor(model?: T, elements?: string[], name?: string, properties?: PropertyDto[]);
                model: T;
                elements: string[];
                name?: string | undefined;
                properties: PropertyDto[];
            }
            class SetPropertyValuesDto<T> {
                constructor(model?: T, element?: string, name?: string, properties?: PropertyDto[]);
                model: T;
                element: string;
                name?: string | undefined;
                properties: PropertyDto[];
            }
            class RemovePropertyValuesDto<T> {
                constructor(model?: T, element?: string, name?: string, names?: string[]);
                model: T;
                element: string;
                name?: string | undefined;
                names: string[];
            }
            class RemovePropertySetDto<T> {
                constructor(model?: T, element?: string, name?: string);
                model: T;
                element: string;
                name?: string | undefined;
            }
            class PropertySetInfoDto {
                name: string;
                properties: Record<string, string | number | boolean>;
            }
            class ComputeQuantitiesDto<T> {
                constructor(model?: T, elements?: string[]);
                model: T;
                elements?: string[] | undefined;
            }
            class QuantitySetInfoDto {
                name: string;
                quantities: Record<string, number>;
            }
            class GeometryDto<T> {
                constructor(model?: T, elements?: string[], groupByClass?: boolean, propertySets?: boolean);
                model: T;
                elements?: string[] | undefined;
                groupByClass?: boolean | undefined;
                propertySets?: boolean | undefined;
            }
            class GeometryElementsDto<T> {
                constructor(model?: T, elements?: string[]);
                model: T;
                elements?: string[] | undefined;
            }
            class GeometryToShapesDto<T> {
                constructor(model?: T, elements?: string[], adjustZtoY?: boolean, emptyWhenFailed?: boolean, facetedMeshes?: boolean, maxTriangles?: number, upAxis?: Base.upAxisConversionEnum);
                model: T;
                elements?: string[] | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustZtoY?: boolean | undefined;
                emptyWhenFailed?: boolean | undefined;
                facetedMeshes?: boolean | undefined;
                maxTriangles?: number | undefined;
            }
            class GeometryToDocumentDto<T> {
                constructor(model?: T, elements?: string[], name?: string, emptyWhenFailed?: boolean, facetedMeshes?: boolean, maxTriangles?: number, groupByClass?: boolean, propertySets?: boolean);
                model: T;
                elements?: string[] | undefined;
                name?: string | undefined;
                emptyWhenFailed?: boolean | undefined;
                facetedMeshes?: boolean | undefined;
                maxTriangles?: number | undefined;
                groupByClass?: boolean | undefined;
                propertySets?: boolean | undefined;
            }
            class GeometryToStepDto<T> {
                constructor(model?: T, elements?: string[], name?: string, fileName?: string, emptyWhenFailed?: boolean, facetedMeshes?: boolean, maxTriangles?: number, compress?: boolean, tryDownload?: boolean, groupByClass?: boolean, propertySets?: boolean);
                model: T;
                elements?: string[] | undefined;
                name?: string | undefined;
                fileName?: string | undefined;
                emptyWhenFailed?: boolean | undefined;
                facetedMeshes?: boolean | undefined;
                maxTriangles?: number | undefined;
                compress?: boolean | undefined;
                tryDownload?: boolean | undefined;
                groupByClass?: boolean | undefined;
                propertySets?: boolean | undefined;
            }
            class GeometryProblemDto {
                globalId: string;
                type: string;
                message: string;
            }
        }
        declare namespace OCCT {
            type GeomCurvePointer = {
                hash: number;
                type: "occ-shape";
            };
            type Geom2dCurvePointer = {
                hash: number;
                type: "occ-shape";
            };
            type GeomSurfacePointer = {
                hash: number;
                type: "occ-shape";
            };
            type TopoDSVertexPointer = {
                hash: number;
                type: "occ-shape";
            };
            type TopoDSEdgePointer = {
                hash: number;
                type: "occ-shape";
            };
            type TopoDSWirePointer = {
                hash: number;
                type: "occ-shape";
            };
            type TopoDSFacePointer = {
                hash: number;
                type: "occ-shape";
            };
            type TopoDSShellPointer = {
                hash: number;
                type: "occ-shape";
            };
            type TopoDSSolidPointer = {
                hash: number;
                type: "occ-shape";
            };
            type TopoDSCompSolidPointer = {
                hash: number;
                type: "occ-shape";
            };
            type TopoDSCompoundPointer = {
                hash: number;
                type: "occ-shape";
            };
            type TDocStdDocumentPointer = {
                hash: number;
                type: "occ-document";
            };
            type TopoDSShapePointer = TopoDSVertexPointer | TopoDSEdgePointer | TopoDSWirePointer | TopoDSFacePointer | TopoDSShellPointer | TopoDSSolidPointer | TopoDSCompoundPointer;
            enum joinTypeEnum {
                arc = "arc",
                intersection = "intersection",
                tangent = "tangent"
            }
            enum bRepOffsetModeEnum {
                skin = "skin",
                pipe = "pipe",
                rectoVerso = "rectoVerso"
            }
            enum approxParametrizationTypeEnum {
                approxChordLength = "approxChordLength",
                approxCentripetal = "approxCentripetal",
                approxIsoParametric = "approxIsoParametric"
            }
            enum directionEnum {
                outside = "outside",
                inside = "inside",
                middle = "middle"
            }
            enum fileTypeEnum {
                iges = "iges",
                step = "step"
            }
            enum topAbsOrientationEnum {
                forward = "forward",
                reversed = "reversed",
                internal = "internal",
                external = "external"
            }
            enum topAbsStateEnum {
                in = "in",
                out = "out",
                on = "on",
                unknown = "unknown"
            }
            enum shapeTypeEnum {
                unknown = "unknown",
                vertex = "vertex",
                edge = "edge",
                wire = "wire",
                face = "face",
                shell = "shell",
                solid = "solid",
                compSolid = "compSolid",
                compound = "compound",
                shape = "shape"
            }
            enum gccEntPositionEnum {
                unqualified = "unqualified",
                enclosing = "enclosing",
                enclosed = "enclosed",
                outside = "outside",
                noqualifier = "noqualifier"
            }
            enum positionResultEnum {
                keepSide1 = "keepSide1",
                keepSide2 = "keepSide2",
                all = "all"
            }
            enum circleInclusionEnum {
                none = "none",
                keepSide1 = "keepSide1",
                keepSide2 = "keepSide2"
            }
            enum twoCircleInclusionEnum {
                none = "none",
                outside = "outside",
                inside = "inside",
                outsideInside = "outsideInside",
                insideOutside = "insideOutside"
            }
            enum fourSidesStrictEnum {
                outside = "outside",
                inside = "inside",
                outsideInside = "outsideInside",
                insideOutside = "insideOutside"
            }
            enum twoSidesStrictEnum {
                outside = "outside",
                inside = "inside"
            }
            enum combinationCirclesForFaceEnum {
                allWithAll = "allWithAll",
                inOrder = "inOrder",
                inOrderClosed = "inOrderClosed"
            }
            enum typeSpecificityEnum {
                curve = 0,
                edge = 1,
                wire = 2,
                face = 3
            }
            enum pointProjectionTypeEnum {
                all = "all",
                closest = "closest",
                furthest = "furthest",
                closestAndFurthest = "closestAndFurthest"
            }
            enum geomFillTrihedronEnum {
                isCorrectedFrenet = "isCorrectedFrenet",
                isFixed = "isFixed",
                isFrenet = "isFrenet",
                isConstantNormal = "isConstantNormal",
                isDarboux = "isDarboux",
                isGuideAC = "isGuideAC",
                isGuidePlan = "isGuidePlan",
                isGuideACWithContact = "isGuideACWithContact",
                isGuidePlanWithContact = "isGuidePlanWithContact",
                isDiscreteTrihedron = "isDiscreteTrihedron"
            }
            enum dxfColorFormatEnum {
                aci = "aci",
                truecolor = "truecolor"
            }
            enum dxfAcadVersionEnum {
                AC1009 = "AC1009",
                AC1015 = "AC1015"
            }
            enum dimensionEndTypeEnum {
                none = "none",
                arrow = "arrow"
            }
            enum wireFromPointsTypeEnum {
                polyline = "polyline",
                interpolated = "interpolated"
            }
            enum cornerModeEnum {
                auto = "auto",
                planarOnly = "planarOnly"
            }
            enum booleanStrategyEnum {
                oneAfterAnother = "oneAfterAnother",
                inGroups = "inGroups",
                allAtOnce = "allAtOnce"
            }
            enum surfaceTypeEnum {
                plane = "plane",
                cylinder = "cylinder",
                cone = "cone",
                sphere = "sphere",
                torus = "torus",
                bezier = "bezier",
                bspline = "bspline",
                revolution = "revolution",
                extrusion = "extrusion",
                offset = "offset",
                other = "other"
            }
            enum curveTypeEnum {
                line = "line",
                circle = "circle",
                ellipse = "ellipse",
                hyperbola = "hyperbola",
                parabola = "parabola",
                bezier = "bezier",
                bspline = "bspline",
                offset = "offset",
                other = "other"
            }
            enum curveFrameEnum {
                frenet = "frenet",
                perpendicular = "perpendicular",
                rotationMinimizing = "rotationMinimizing"
            }
            enum surfaceAnalysisEnum {
                none = "none",
                gaussian = "gaussian",
                mean = "mean",
                maxCurvature = "maxCurvature",
                minCurvature = "minCurvature",
                minRadius = "minRadius",
                draftAngle = "draftAngle"
            }
            enum continuityEnum {
                position = "position",
                tangent = "tangent",
                curvature = "curvature"
            }
            enum fillingStyleEnum {
                stretch = "stretch",
                coons = "coons",
                curved = "curved"
            }
            enum featureExtentEnum {
                length = "length",
                untilFace = "untilFace",
                throughAll = "throughAll"
            }
            enum upAxisEnum {
                y = "y",
                z = "z"
            }
            enum designRebindEnum {
                never = "never",
                report = "report"
            }
            enum sectionKeepEnum {
                behindAll = "behindAll",
                behindAny = "behindAny"
            }
            enum sheetMetalPlateSideEnum {
                back = "back",
                front = "front",
                centered = "centered"
            }
            enum sheetMetalContourSideEnum {
                left = "left",
                right = "right",
                centered = "centered"
            }
            enum sheetMetalLoftSideEnum {
                inside = "inside",
                outside = "outside",
                centered = "centered"
            }
            enum sheetMetalLoftMethodEnum {
                bent = "bent",
                formed = "formed"
            }
            enum sheetMetalBendDirectionEnum {
                up = "up",
                down = "down"
            }
            enum sheetMetalLengthReferenceEnum {
                outerSharp = "outerSharp",
                innerSharp = "innerSharp",
                tangent = "tangent"
            }
            enum sheetMetalFlangePositionEnum {
                materialInside = "materialInside",
                materialOutside = "materialOutside",
                bendOutside = "bendOutside"
            }
            enum sheetMetalReliefEnum {
                rectangular = "rectangular",
                obround = "obround",
                tear = "tear",
                none = "none"
            }
            enum sheetMetalCornerReliefEnum {
                bendRegion = "bendRegion",
                circular = "circular",
                square = "square"
            }
            enum sheetMetalHemStyleEnum {
                closed = "closed",
                open = "open",
                teardrop = "teardrop",
                rolled = "rolled",
                double = "double"
            }
            enum sheetMetalHemPositionEnum {
                inside = "inside",
                outside = "outside"
            }
            enum sheetMetalFoldPositionEnum {
                centerline = "centerline",
                bendOutside = "bendOutside"
            }
            enum sheetMetalFixedSideEnum {
                left = "left",
                right = "right"
            }
            enum sheetMetalTaperFromEnum {
                tangent = "tangent",
                edge = "edge"
            }
            enum sheetMetalClosureEnum {
                overlap = "overlap",
                underlap = "underlap",
                butt = "butt"
            }
            enum sheetMetalCornerKindEnum {
                all = "all",
                convex = "convex",
                concave = "concave"
            }
            enum sheetMetalCornerStyleEnum {
                round = "round",
                bevel = "bevel"
            }
            enum sheetMetalFormEnum {
                dimple = "dimple",
                louver = "louver",
                bridge = "bridge",
                extrudedHole = "extrudedHole",
                emboss = "emboss",
                bead = "bead"
            }
            enum sheetMetalBendTableValueEnum {
                kFactor = "kFactor",
                allowance = "allowance",
                deduction = "deduction"
            }
            enum sheetMetalBendLineEnum {
                insideTangents = "insideTangents",
                outsideTangents = "outsideTangents",
                insideCenter = "insideCenter",
                outsideCenter = "outsideCenter"
            }
            enum voronoiCells2dOutputEnum {
                faces = "faces",
                edges = "edges"
            }
            enum voronoiCells3dOutputEnum {
                solids = "solids",
                faces = "faces",
                edges = "edges"
            }
            enum voronoiDelaunayOutputEnum {
                edges = "edges",
                triangles = "triangles"
            }
            enum voronoiOutsideSeedsEnum {
                refuse = "refuse",
                drop = "drop"
            }
            enum voronoiCoincidentSeedsEnum {
                refuse = "refuse",
                merge = "merge"
            }
            enum voronoiShrinkEnum {
                scale = "scale",
                inset = "inset"
            }
            enum voronoiFalloffEnum {
                linear = "linear",
                smooth = "smooth",
                inverse = "inverse",
                exponential = "exponential"
            }
            enum voronoiCombineEnum {
                max = "max",
                min = "min",
                sum = "sum",
                mean = "mean"
            }
            enum voronoiAffectorModeEnum {
                auto = "auto",
                region = "region",
                surface = "surface"
            }
            enum voronoiSeedMethodEnum {
                random = "random",
                grid = "grid",
                poisson = "poisson"
            }
            enum voronoiBeamBuildEnum {
                solids = "solids",
                graph = "graph"
            }
            enum voronoiWallEnum {
                none = "none",
                scale = "scale",
                inset = "inset"
            }
            enum voronoiWindowsEnum {
                none = "none",
                scale = "scale",
                inset = "inset"
            }
            enum planarThickenSideEnum {
                inward = "inward",
                normal = "normal",
                reversed = "reversed"
            }
            enum planarThickenOutputEnum {
                solid = "solid",
                pieces = "pieces"
            }
            enum planarThickenCuttingHolesEnum {
                refuse = "refuse",
                close = "close"
            }
            interface FaceColorGroups {
                [color: string]: number[];
            }
            class DecomposedMeshDto {
                constructor(faceList?: DecomposedFaceDto[], edgeList?: DecomposedEdgeDto[]);
                faceList: DecomposedFaceDto[];
                edgeList: DecomposedEdgeDto[];
                pointsList: Base.Point3[];
                colorGroups?: FaceColorGroups | undefined;
                isoCurveList?: Base.Point3[][] | undefined;
            }
            class DecomposedManifoldMeshDto {
                numProp: number;
                vertProperties: Float32Array;
                triVerts: Uint32Array;
            }
            class DecomposedFaceDto {
                faceIndex: number;
                normalCoord: number[];
                numberOfTriangles: number;
                triIndexes: number[];
                vertexCoord: number[];
                vertexCoordVec: Base.Vector3[];
                centerPoint: Base.Point3;
                centerNormal: Base.Vector3;
                uvs: number[];
                area?: number | undefined;
                centerOfMass?: Base.Point3 | undefined;
                surfaceType?: string | undefined;
                tolerance?: number | undefined;
                adjacentFaces?: number[] | undefined;
                faceUid?: number | undefined;
                analysisValues?: number[] | undefined;
            }
            class DecomposedEdgeDto {
                edgeIndex: number;
                middlePoint: Base.Point3;
                vertexCoord: Base.Vector3[];
                length?: number | undefined;
                centerOfMass?: Base.Point3 | undefined;
                curveType?: string | undefined;
                degenerated?: boolean | undefined;
                incidentFaces?: number[] | undefined;
                edgeUid?: number | undefined;
            }
            class DecomposedFaceBuffersDto {
                faceIndex: number;
                vertexCoord: Float32Array;
                normalCoord: Float32Array;
                triIndexes: Uint32Array;
                numberOfTriangles: number;
                uvs: Float32Array;
                centerPoint: Base.Point3 | null;
                centerNormal: Base.Vector3 | null;
                area?: number | undefined;
                centerOfMass?: Base.Point3 | undefined;
                surfaceType?: string | undefined;
                tolerance?: number | undefined;
                adjacentFaces?: number[] | undefined;
                faceUid?: number | undefined;
                analysisValues?: Float32Array | undefined;
            }
            class DecomposedMeshBuffersDto {
                faceList: DecomposedFaceBuffersDto[];
                edgeList: DecomposedEdgeDto[];
                pointsList: Base.Point3[];
                colorGroups?: FaceColorGroups | undefined;
                isoCurveList?: Base.Point3[][] | undefined;
            }
            class ShapesDto<T> {
                constructor(shapes?: T[]);
                shapes: T[];
            }
            class PointDto {
                constructor(point?: Base.Point3);
                point?: Base.Point3 | undefined;
            }
            class XYZDto {
                constructor(x?: number, y?: number, z?: number);
                x?: number | undefined;
                y?: number | undefined;
                z?: number | undefined;
            }
            class PointsDto {
                constructor(points?: Base.Point3[]);
                points: Base.Point3[];
            }
            class ConstraintTanLinesFromPtToCircleDto<T> {
                constructor(circle?: T, point?: Base.Point3, tolerance?: number, positionResult?: positionResultEnum, circleRemainder?: circleInclusionEnum);
                circle: T;
                point: Base.Point3;
                tolerance?: number | undefined;
                positionResult?: positionResultEnum | undefined;
                circleRemainder?: circleInclusionEnum | undefined;
            }
            class ConstraintTanLinesFromTwoPtsToCircleDto<T> {
                constructor(circle?: T, point1?: Base.Point3, point2?: Base.Point3, tolerance?: number, positionResult?: positionResultEnum, circleRemainder?: circleInclusionEnum);
                circle: T;
                point1: Base.Point3;
                point2: Base.Point3;
                tolerance?: number | undefined;
                positionResult?: positionResultEnum | undefined;
                circleRemainder?: circleInclusionEnum | undefined;
            }
            class ConstraintTanLinesOnTwoCirclesDto<T> {
                constructor(circle1?: T, circle2?: T, tolerance?: number, positionResult?: positionResultEnum, circleRemainders?: twoCircleInclusionEnum);
                circle1: T;
                circle2: T;
                tolerance?: number | undefined;
                positionResult?: positionResultEnum | undefined;
                circleRemainders?: twoCircleInclusionEnum | undefined;
            }
            class ConstraintTanCirclesOnTwoCirclesDto<T> {
                constructor(circle1?: T, circle2?: T, tolerance?: number, radius?: number);
                circle1: T;
                circle2: T;
                tolerance?: number | undefined;
                radius?: number | undefined;
            }
            class ConstraintTanCirclesOnCircleAndPntDto<T> {
                constructor(circle?: T, point?: Base.Point3, tolerance?: number, radius?: number);
                circle: T;
                point: Base.Point3;
                tolerance?: number | undefined;
                radius?: number | undefined;
            }
            class CurveAndSurfaceDto<T, U> {
                constructor(curve?: T, surface?: U);
                curve: T;
                surface: U;
            }
            class FilletTwoEdgesInPlaneDto<T> {
                constructor(edge1?: T, edge2?: T, planeOrigin?: Base.Point3, planeDirection?: Base.Vector3, radius?: number, solution?: number);
                edge1: T;
                edge2: T;
                planeOrigin?: Base.Point3 | undefined;
                planeDirection?: Base.Vector3 | undefined;
                radius?: number | undefined;
                solution?: number | undefined;
            }
            class ClosestPointsOnShapeFromPointsDto<T> {
                constructor(shape?: T, points?: Base.Point3[]);
                shape: T;
                points: Base.Point3[];
            }
            class BoundingBoxDto {
                constructor(bbox?: BoundingBoxPropsDto);
                bbox?: BoundingBoxPropsDto | undefined;
            }
            class BoundingBoxPropsDto {
                constructor(min?: Base.Point3, max?: Base.Point3, center?: Base.Point3, size?: Base.Vector3);
                min: Base.Point3;
                max: Base.Point3;
                center: Base.Point3;
                size: Base.Vector3;
            }
            class BoundingSpherePropsDto {
                constructor(center?: Base.Point3, radius?: number);
                center: Base.Point3;
                radius: number;
            }
            class SplitWireOnPointsDto<T> {
                constructor(shape?: T, points?: Base.Point3[]);
                shape: T;
                points: Base.Point3[];
            }
            class ClosestPointsOnShapesFromPointsDto<T> {
                constructor(shapes?: T[], points?: Base.Point3[]);
                shapes: T[];
                points: Base.Point3[];
            }
            class ClosestPointsBetweenTwoShapesDto<T> {
                constructor(shape1?: T, shape2?: T);
                shape1: T;
                shape2: T;
            }
            class FaceFromSurfaceAndWireDto<T, U> {
                constructor(surface?: T, wire?: U, inside?: boolean);
                surface: T;
                wire: U;
                inside?: boolean | undefined;
            }
            class WireOnFaceDto<T, U> {
                constructor(wire?: T, face?: U);
                wire: T;
                face: U;
            }
            abstract class DrawShapeSharedDto {
                faceOpacity?: number | undefined;
                edgeOpacity?: number | undefined;
                edgeColour?: Base.Color | undefined;
                faceMaterial?: Base.Material | undefined;
                faceColour?: Base.Color | undefined;
                edgeWidth?: number | undefined;
                drawEdges?: boolean | undefined;
                drawFaces?: boolean | undefined;
                drawVertices?: boolean | undefined;
                vertexColour?: string | undefined;
                vertexSize?: number | undefined;
                precision?: number | undefined;
                angularDeflection?: number | undefined;
                relativeDeflection?: boolean | undefined;
                precisionShare?: number | undefined;
                drawEdgeIndexes?: boolean | undefined;
                edgeIndexHeight?: number | undefined;
                edgeIndexColour?: Base.Color | undefined;
                drawFaceIndexes?: boolean | undefined;
                faceIndexHeight?: number | undefined;
                faceIndexColour?: Base.Color | undefined;
                drawTwoSided?: boolean | undefined;
                backFaceColour?: Base.Color | undefined;
                backFaceOpacity?: number | undefined;
                keepMeshData?: boolean | undefined;
                allowQualityDecrease?: boolean | undefined;
                forceFaceDeflection?: boolean | undefined;
                drawIsoCurves?: boolean | undefined;
                isoCurvesU?: number | undefined;
                isoCurvesV?: number | undefined;
                isoCurvesColour?: Base.Color | undefined;
                surfaceAnalysis?: surfaceAnalysisEnum | undefined;
                draftDirection?: Base.Vector3 | undefined;
                analysisMin?: number | undefined;
                analysisMax?: number | undefined;
            }
            class DrawShapeDto<T> extends DrawShapeSharedDto {
                constructor(shape?: T, faceOpacity?: number, edgeOpacity?: number, edgeColour?: Base.Color, faceMaterial?: Base.Material, faceColour?: Base.Color, edgeWidth?: number, drawEdges?: boolean, drawFaces?: boolean, drawVertices?: boolean, vertexColour?: Base.Color, vertexSize?: number, precision?: number, drawEdgeIndexes?: boolean, edgeIndexHeight?: number, edgeIndexColour?: Base.Color, drawFaceIndexes?: boolean, faceIndexHeight?: number, faceIndexColour?: Base.Color, drawTwoSided?: boolean, backFaceColour?: Base.Color, backFaceOpacity?: number, keepMeshData?: boolean, allowQualityDecrease?: boolean, forceFaceDeflection?: boolean, drawIsoCurves?: boolean, isoCurvesU?: number, isoCurvesV?: number, isoCurvesColour?: Base.Color, surfaceAnalysis?: surfaceAnalysisEnum, draftDirection?: Base.Vector3, analysisMin?: number, analysisMax?: number, angularDeflection?: number, relativeDeflection?: boolean, precisionShare?: number);
                shape?: T | undefined;
            }
            class DrawShapesDto<T> extends DrawShapeSharedDto {
                constructor(shapes?: T[], faceOpacity?: number, edgeOpacity?: number, edgeColour?: Base.Color, faceMaterial?: Base.Material, faceColour?: Base.Color, edgeWidth?: number, drawEdges?: boolean, drawFaces?: boolean, drawVertices?: boolean, vertexColour?: Base.Color, vertexSize?: number, precision?: number, drawEdgeIndexes?: boolean, edgeIndexHeight?: number, edgeIndexColour?: Base.Color, drawFaceIndexes?: boolean, faceIndexHeight?: number, faceIndexColour?: Base.Color, drawTwoSided?: boolean, backFaceColour?: Base.Color, backFaceOpacity?: number, keepMeshData?: boolean, allowQualityDecrease?: boolean, forceFaceDeflection?: boolean, drawIsoCurves?: boolean, isoCurvesU?: number, isoCurvesV?: number, isoCurvesColour?: Base.Color, surfaceAnalysis?: surfaceAnalysisEnum, draftDirection?: Base.Vector3, analysisMin?: number, analysisMax?: number, angularDeflection?: number, relativeDeflection?: boolean, precisionShare?: number);
                shapes: T[];
            }
            class FaceSubdivisionDto<T> {
                constructor(shape?: T, nrDivisionsU?: number, nrDivisionsV?: number, shiftHalfStepU?: boolean, removeStartEdgeU?: boolean, removeEndEdgeU?: boolean, shiftHalfStepV?: boolean, removeStartEdgeV?: boolean, removeEndEdgeV?: boolean);
                shape: T;
                nrDivisionsU?: number | undefined;
                nrDivisionsV?: number | undefined;
                shiftHalfStepU?: boolean | undefined;
                removeStartEdgeU?: boolean | undefined;
                removeEndEdgeU?: boolean | undefined;
                shiftHalfStepV?: boolean | undefined;
                removeStartEdgeV?: boolean | undefined;
                removeEndEdgeV?: boolean | undefined;
            }
            class FaceSubdivisionToWiresDto<T> {
                constructor(shape?: T, nrDivisions?: number, isU?: boolean, shiftHalfStep?: boolean, removeStart?: boolean, removeEnd?: boolean);
                shape: T;
                nrDivisions?: number | undefined;
                isU?: boolean | undefined;
                shiftHalfStep?: boolean | undefined;
                removeStart?: boolean | undefined;
                removeEnd?: boolean | undefined;
            }
            class FaceSubdivideToRectangleWiresDto<T> {
                constructor(shape?: T, nrRectanglesU?: number, nrRectanglesV?: number, scalePatternU?: number[], scalePatternV?: number[], filletPattern?: number[], inclusionPattern?: boolean[], offsetFromBorderU?: number, offsetFromBorderV?: number);
                shape: T;
                nrRectanglesU?: number | undefined;
                nrRectanglesV?: number | undefined;
                scalePatternU?: number[] | undefined;
                scalePatternV?: number[] | undefined;
                filletPattern?: number[] | undefined;
                inclusionPattern?: boolean[] | undefined;
                offsetFromBorderU?: number | undefined;
                offsetFromBorderV?: number | undefined;
            }
            class FaceSubdivideToHexagonWiresDto<T> {
                constructor(shape?: T, nrHexagonsU?: number, nrHexagonsV?: number, flatU?: boolean, scalePatternU?: number[], scalePatternV?: number[], filletPattern?: number[], inclusionPattern?: boolean[], offsetFromBorderU?: number, offsetFromBorderV?: number, extendUUp?: boolean, extendUBottom?: boolean, extendVUp?: boolean, extendVBottom?: boolean);
                shape: T;
                nrHexagonsU?: number | undefined;
                nrHexagonsV?: number | undefined;
                flatU?: boolean | undefined;
                scalePatternU?: number[] | undefined;
                scalePatternV?: number[] | undefined;
                filletPattern?: number[] | undefined;
                inclusionPattern?: boolean[] | undefined;
                offsetFromBorderU?: number | undefined;
                offsetFromBorderV?: number | undefined;
                extendUUp?: boolean | undefined;
                extendUBottom?: boolean | undefined;
                extendVUp?: boolean | undefined;
                extendVBottom?: boolean | undefined;
            }
            class FaceSubdivideToHexagonHolesDto<T> {
                constructor(shape?: T, nrHexagonsU?: number, nrHexagonsV?: number, flatU?: boolean, holesToFaces?: boolean, scalePatternU?: number[], scalePatternV?: number[], filletPattern?: number[], inclusionPattern?: boolean[], offsetFromBorderU?: number, offsetFromBorderV?: number);
                shape: T;
                nrHexagonsU?: number | undefined;
                nrHexagonsV?: number | undefined;
                flatU?: boolean | undefined;
                holesToFaces?: boolean | undefined;
                scalePatternU?: number[] | undefined;
                scalePatternV?: number[] | undefined;
                filletPattern?: number[] | undefined;
                inclusionPattern?: boolean[] | undefined;
                offsetFromBorderU?: number | undefined;
                offsetFromBorderV?: number | undefined;
            }
            class FaceSubdivideToRectangleHolesDto<T> {
                constructor(shape?: T, nrRectanglesU?: number, nrRectanglesV?: number, scalePatternU?: number[], scalePatternV?: number[], filletPattern?: number[], inclusionPattern?: boolean[], holesToFaces?: boolean, offsetFromBorderU?: number, offsetFromBorderV?: number);
                shape: T;
                nrRectanglesU?: number | undefined;
                nrRectanglesV?: number | undefined;
                scalePatternU?: number[] | undefined;
                scalePatternV?: number[] | undefined;
                filletPattern?: number[] | undefined;
                inclusionPattern?: boolean[] | undefined;
                holesToFaces?: boolean | undefined;
                offsetFromBorderU?: number | undefined;
                offsetFromBorderV?: number | undefined;
            }
            class FaceSubdivisionControlledDto<T> {
                constructor(shape?: T, nrDivisionsU?: number, nrDivisionsV?: number, shiftHalfStepNthU?: number, shiftHalfStepUOffsetN?: number, removeStartEdgeNthU?: number, removeStartEdgeUOffsetN?: number, removeEndEdgeNthU?: number, removeEndEdgeUOffsetN?: number, shiftHalfStepNthV?: number, shiftHalfStepVOffsetN?: number, removeStartEdgeNthV?: number, removeStartEdgeVOffsetN?: number, removeEndEdgeNthV?: number, removeEndEdgeVOffsetN?: number);
                shape: T;
                nrDivisionsU?: number | undefined;
                nrDivisionsV?: number | undefined;
                shiftHalfStepNthU?: number | undefined;
                shiftHalfStepUOffsetN?: number | undefined;
                removeStartEdgeNthU?: number | undefined;
                removeStartEdgeUOffsetN?: number | undefined;
                removeEndEdgeNthU?: number | undefined;
                removeEndEdgeUOffsetN?: number | undefined;
                shiftHalfStepNthV?: number | undefined;
                shiftHalfStepVOffsetN?: number | undefined;
                removeStartEdgeNthV?: number | undefined;
                removeStartEdgeVOffsetN?: number | undefined;
                removeEndEdgeNthV?: number | undefined;
                removeEndEdgeVOffsetN?: number | undefined;
            }
            class FaceLinearSubdivisionDto<T> {
                constructor(shape?: T, isU?: boolean, param?: number, nrPoints?: number, shiftHalfStep?: boolean, removeStartPoint?: boolean, removeEndPoint?: boolean);
                shape: T;
                isU?: boolean | undefined;
                param?: number | undefined;
                nrPoints?: number | undefined;
                shiftHalfStep?: boolean | undefined;
                removeStartPoint?: boolean | undefined;
                removeEndPoint?: boolean | undefined;
            }
            class WireAlongParamDto<T> {
                constructor(shape?: T, isU?: boolean, param?: number);
                shape: T;
                isU?: boolean | undefined;
                param?: number | undefined;
            }
            class WiresAlongParamsDto<T> {
                constructor(shape?: T, isU?: boolean, params?: number[]);
                shape: T;
                isU?: boolean | undefined;
                params: number[];
            }
            class DataOnUVDto<T> {
                constructor(shape?: T, paramU?: number, paramV?: number);
                shape: T;
                paramU?: number | undefined;
                paramV?: number | undefined;
            }
            class DataOnUVsDto<T> {
                constructor(shape?: T, paramsUV?: [
                    number,
                    number
                ][]);
                shape: T;
                paramsUV?: [
                    number,
                    number
                ][] | undefined;
            }
            class PolygonDto {
                constructor(points?: Base.Point3[]);
                points: Base.Point3[];
            }
            class PolygonsDto {
                constructor(polygons?: PolygonDto[], returnCompound?: boolean);
                polygons: PolygonDto[];
                returnCompound?: boolean | undefined;
            }
            class PolylineDto {
                constructor(points?: Base.Point3[]);
                points: Base.Point3[];
            }
            class PolylineBaseDto {
                constructor(polyline?: Base.Polyline3);
                polyline: Base.Polyline3;
            }
            class PolylinesBaseDto {
                constructor(polylines?: Base.Polyline3[]);
                polylines: Base.Polyline3[];
            }
            class LineBaseDto {
                constructor(line?: Base.Line3);
                line: Base.Line3;
            }
            class LinesBaseDto {
                constructor(lines?: Base.Line3[]);
                lines: Base.Line3[];
            }
            class SegmentBaseDto {
                constructor(segment?: Base.Segment3);
                segment: Base.Segment3;
            }
            class SegmentsBaseDto {
                constructor(segments?: Base.Segment3[]);
                segments: Base.Segment3[];
            }
            class TriangleBaseDto {
                constructor(triangle?: Base.Triangle3);
                triangle: Base.Triangle3;
            }
            class MeshBaseDto {
                constructor(mesh?: Base.Mesh3);
                mesh: Base.Mesh3;
            }
            class PolylinesDto {
                constructor(polylines?: PolylineDto[], returnCompound?: boolean);
                polylines: PolylineDto[];
                returnCompound?: boolean | undefined;
            }
            class SquareDto {
                constructor(size?: number, center?: Base.Point3, direction?: Base.Vector3);
                size?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class RectangleDto {
                constructor(width?: number, length?: number, center?: Base.Point3, direction?: Base.Vector3);
                width?: number | undefined;
                length?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class LPolygonDto {
                constructor(widthFirst?: number, lengthFirst?: number, widthSecond?: number, lengthSecond?: number, align?: directionEnum, rotation?: number, center?: Base.Point3, direction?: Base.Vector3);
                widthFirst?: number | undefined;
                lengthFirst?: number | undefined;
                widthSecond?: number | undefined;
                lengthSecond?: number | undefined;
                align?: directionEnum | undefined;
                rotation?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class IBeamProfileDto {
                constructor(width?: number, height?: number, webThickness?: number, flangeThickness?: number, alignment?: Base.basicAlignmentEnum, rotation?: number, center?: Base.Point3, direction?: Base.Vector3);
                width?: number | undefined;
                height?: number | undefined;
                webThickness?: number | undefined;
                flangeThickness?: number | undefined;
                alignment?: Base.basicAlignmentEnum | undefined;
                rotation?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class HBeamProfileDto {
                constructor(width?: number, height?: number, webThickness?: number, flangeThickness?: number, alignment?: Base.basicAlignmentEnum, rotation?: number, center?: Base.Point3, direction?: Base.Vector3);
                width?: number | undefined;
                height?: number | undefined;
                webThickness?: number | undefined;
                flangeThickness?: number | undefined;
                alignment?: Base.basicAlignmentEnum | undefined;
                rotation?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class TBeamProfileDto {
                constructor(width?: number, height?: number, webThickness?: number, flangeThickness?: number, alignment?: Base.basicAlignmentEnum, rotation?: number, center?: Base.Point3, direction?: Base.Vector3);
                width?: number | undefined;
                height?: number | undefined;
                webThickness?: number | undefined;
                flangeThickness?: number | undefined;
                alignment?: Base.basicAlignmentEnum | undefined;
                rotation?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class UBeamProfileDto {
                constructor(width?: number, height?: number, webThickness?: number, flangeThickness?: number, flangeWidth?: number, alignment?: Base.basicAlignmentEnum, rotation?: number, center?: Base.Point3, direction?: Base.Vector3);
                width?: number | undefined;
                height?: number | undefined;
                webThickness?: number | undefined;
                flangeThickness?: number | undefined;
                flangeWidth?: number | undefined;
                alignment?: Base.basicAlignmentEnum | undefined;
                rotation?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class ExtrudedSolidDto {
                constructor(extrusionLengthFront?: number, extrusionLengthBack?: number, center?: Base.Point3, direction?: Base.Vector3);
                extrusionLengthFront: number;
                extrusionLengthBack: number;
                center: Base.Point3;
                direction: Base.Vector3;
            }
            class IBeamProfileSolidDto extends IBeamProfileDto {
                constructor(width?: number, height?: number, webThickness?: number, flangeThickness?: number, alignment?: Base.basicAlignmentEnum, rotation?: number, center?: Base.Point3, direction?: Base.Vector3, extrusionLengthFront?: number, extrusionLengthBack?: number);
                extrusionLengthFront?: number | undefined;
                extrusionLengthBack?: number | undefined;
            }
            class HBeamProfileSolidDto extends HBeamProfileDto {
                constructor(width?: number, height?: number, webThickness?: number, flangeThickness?: number, alignment?: Base.basicAlignmentEnum, rotation?: number, center?: Base.Point3, direction?: Base.Vector3, extrusionLengthFront?: number, extrusionLengthBack?: number);
                extrusionLengthFront?: number | undefined;
                extrusionLengthBack?: number | undefined;
            }
            class TBeamProfileSolidDto extends TBeamProfileDto {
                constructor(width?: number, height?: number, webThickness?: number, flangeThickness?: number, alignment?: Base.basicAlignmentEnum, rotation?: number, center?: Base.Point3, direction?: Base.Vector3, extrusionLengthFront?: number, extrusionLengthBack?: number);
                extrusionLengthFront?: number | undefined;
                extrusionLengthBack?: number | undefined;
            }
            class UBeamProfileSolidDto extends UBeamProfileDto {
                constructor(width?: number, height?: number, webThickness?: number, flangeThickness?: number, flangeWidth?: number, alignment?: Base.basicAlignmentEnum, rotation?: number, center?: Base.Point3, direction?: Base.Vector3, extrusionLengthFront?: number, extrusionLengthBack?: number);
                extrusionLengthFront?: number | undefined;
                extrusionLengthBack?: number | undefined;
            }
            class BoxDto {
                constructor(width?: number, length?: number, height?: number, center?: Base.Point3, originOnCenter?: boolean);
                width?: number | undefined;
                length?: number | undefined;
                height?: number | undefined;
                center?: Base.Point3 | undefined;
                originOnCenter?: boolean | undefined;
            }
            class CubeDto {
                constructor(size?: number, center?: Base.Point3, originOnCenter?: boolean);
                size?: number | undefined;
                center?: Base.Point3 | undefined;
                originOnCenter?: boolean | undefined;
            }
            class BoxFromCornerDto {
                constructor(width?: number, length?: number, height?: number, corner?: Base.Point3);
                width?: number | undefined;
                length?: number | undefined;
                height?: number | undefined;
                corner?: Base.Point3 | undefined;
            }
            class SphereDto {
                constructor(radius?: number, center?: Base.Point3);
                radius?: number | undefined;
                center?: Base.Point3 | undefined;
            }
            class ConeDto {
                constructor(radius1?: number, radius2?: number, height?: number, angle?: number, center?: Base.Point3, direction?: Base.Vector3);
                radius1?: number | undefined;
                radius2?: number | undefined;
                height?: number | undefined;
                angle?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Point3 | undefined;
            }
            class TorusDto {
                constructor(majorRadius?: number, minorRadius?: number, center?: Base.Point3, direction?: Base.Vector3, angle?: number);
                majorRadius?: number | undefined;
                minorRadius?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                angle?: number | undefined;
            }
            class LineDto {
                constructor(start?: Base.Point3, end?: Base.Point3);
                start?: Base.Point3 | undefined;
                end?: Base.Point3 | undefined;
            }
            class LineWithExtensionsDto {
                constructor(start?: Base.Point3, end?: Base.Point3, extensionStart?: number, extensionEnd?: number);
                start?: Base.Point3 | undefined;
                end?: Base.Point3 | undefined;
                extensionStart?: number | undefined;
                extensionEnd?: number | undefined;
            }
            class LinesDto {
                constructor(lines?: LineDto[], returnCompound?: boolean);
                lines: LineDto[];
                returnCompound?: boolean | undefined;
            }
            class ArcEdgeTwoPointsTangentDto {
                constructor(start?: Base.Point3, tangentVec?: Base.Vector3, end?: Base.Point3);
                start?: Base.Point3 | undefined;
                tangentVec?: Base.Vector3 | undefined;
                end?: Base.Point3 | undefined;
            }
            class ArcEdgeCircleTwoPointsDto<T> {
                constructor(circle?: T, start?: Base.Point3, end?: Base.Point3, sense?: boolean);
                circle: T;
                start?: Base.Point3 | undefined;
                end?: Base.Point3 | undefined;
                sense?: boolean | undefined;
            }
            class ArcEdgeCircleTwoAnglesDto<T> {
                constructor(circle?: T, alphaAngle1?: number, alphaAngle2?: number, sense?: boolean);
                circle: T;
                alphaAngle1?: number | undefined;
                alphaAngle2?: number | undefined;
                sense?: boolean | undefined;
            }
            class ArcEdgeCirclePointAngleDto<T> {
                constructor(circle?: T, alphaAngle?: number, sense?: boolean);
                circle: T;
                point: Base.Point3;
                alphaAngle?: number | undefined;
                sense?: boolean | undefined;
            }
            class ArcEdgeThreePointsDto {
                constructor(start?: Base.Point3, middle?: Base.Point3, end?: Base.Point3);
                start?: Base.Point3 | undefined;
                middle?: Base.Point3 | undefined;
                end?: Base.Point3 | undefined;
            }
            class CylinderDto {
                constructor(radius?: number, height?: number, center?: Base.Point3, direction?: Base.Vector3, angle?: number, originOnCenter?: boolean);
                radius?: number | undefined;
                height?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                angle?: number | undefined;
                originOnCenter?: boolean | undefined;
            }
            class CylindersOnLinesDto {
                constructor(radius?: number, lines?: Base.Line3[]);
                radius?: number | undefined;
                lines: Base.Line3[];
            }
            class FilletDto<T> {
                constructor(shape?: T, radius?: number, radiusList?: number[], indexes?: number[]);
                shape: T;
                radius?: number | undefined;
                radiusList?: number[] | undefined;
                indexes?: number[] | undefined;
            }
            class FilletShapesDto<T> {
                constructor(shapes?: T[], radius?: number, radiusList?: number[], indexes?: number[]);
                shapes: T[];
                radius?: number | undefined;
                radiusList?: number[] | undefined;
                indexes?: number[] | undefined;
            }
            class FilletEdgesListDto<T, U> {
                constructor(shape?: T, edges?: U[], radiusList?: number[]);
                shape: T;
                edges: U[];
                radiusList: number[];
            }
            class FilletEdgesListOneRadiusDto<T, U> {
                constructor(shape?: T, edges?: U[], radius?: number);
                shape: T;
                edges: U[];
                radius?: number | undefined;
            }
            class FilletEdgeVariableRadiusDto<T, U> {
                constructor(shape?: T, edge?: U, radiusList?: number[], paramsU?: number[]);
                shape: T;
                edge: U;
                radiusList: number[];
                paramsU: number[];
            }
            class FilletEdgesVariableRadiusDto<T, U> {
                constructor(shape?: T, edges?: U[], radiusLists?: number[][], paramsULists?: number[][]);
                shape: T;
                edges: U[];
                radiusLists: number[][];
                paramsULists: number[][];
            }
            class FilletEdgesSameVariableRadiusDto<T, U> {
                constructor(shape?: T, edges?: U[], radiusList?: number[], paramsU?: number[]);
                shape: T;
                edges: U[];
                radiusList: number[];
                paramsU: number[];
            }
            abstract class Fillet3DWireSharedDto {
                radius?: number | undefined;
                radiusList?: number[] | undefined;
                indexes?: number[] | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class Fillet3DWiresDto<T> extends Fillet3DWireSharedDto {
                constructor(shapes?: T[], radius?: number, direction?: Base.Vector3, radiusList?: number[], indexes?: number[]);
                shapes: T[];
            }
            class Fillet3DWireDto<T> extends Fillet3DWireSharedDto {
                constructor(shape?: T, radius?: number, direction?: Base.Vector3, radiusList?: number[], indexes?: number[]);
                shape: T;
            }
            class ChamferDto<T> {
                constructor(shape?: T, distance?: number, distanceList?: number[], indexes?: number[]);
                shape: T;
                distance?: number | undefined;
                distanceList?: number[] | undefined;
                indexes?: number[] | undefined;
            }
            class ChamferEdgesListDto<T, U> {
                constructor(shape?: T, edges?: U[], distanceList?: number[]);
                shape: T;
                edges: U[];
                distanceList: number[];
            }
            class ChamferEdgeDistAngleDto<T, U, F> {
                constructor(shape?: T, edge?: U, face?: F, distance?: number, angle?: number);
                shape: T;
                edge: U;
                face: F;
                distance?: number | undefined;
                angle?: number | undefined;
            }
            class ChamferEdgeTwoDistancesDto<T, U, F> {
                constructor(shape?: T, edge?: U, face?: F, distance1?: number, distance2?: number);
                shape: T;
                edge: U;
                face: F;
                distance1?: number | undefined;
                distance2?: number | undefined;
            }
            class ChamferEdgesTwoDistancesListsDto<T, U, F> {
                constructor(shape?: T, edges?: U[], faces?: F[], distances1?: number[], distances2?: number[]);
                shape: T;
                edges: U[];
                faces: F[];
                distances1: number[];
                distances2: number[];
            }
            class ChamferEdgesTwoDistancesDto<T, U, F> {
                constructor(shape?: T, edges?: U[], faces?: F[], distance1?: number, distance2?: number);
                shape: T;
                edges: U[];
                faces: F[];
                distance1?: number | undefined;
                distance2?: number | undefined;
            }
            class ChamferEdgesDistsAnglesDto<T, U, F> {
                constructor(shape?: T, edges?: U[], faces?: F[], distances?: number[], angles?: number[]);
                shape: T;
                edges: U[];
                faces: F[];
                distances: number[];
                angles: number[];
            }
            class ChamferEdgesDistAngleDto<T, U, F> {
                constructor(shape?: T, edges?: U[], faces?: F[], distance?: number, angle?: number);
                shape: T;
                edges: U[];
                faces: F[];
                distance?: number | undefined;
                angle?: number | undefined;
            }
            class BSplineDto {
                constructor(points?: Base.Point3[], closed?: boolean);
                points: Base.Point3[];
                closed?: boolean | undefined;
            }
            class BSplinesDto {
                constructor(bSplines?: BSplineDto[], returnCompound?: boolean);
                bSplines: BSplineDto[];
                returnCompound?: boolean | undefined;
            }
            class WireFromTwoCirclesTanDto<T> {
                constructor(circle1?: T, circle2?: T, keepLines?: twoSidesStrictEnum, circleRemainders?: fourSidesStrictEnum, tolerance?: number);
                circle1: T;
                circle2: T;
                keepLines?: twoSidesStrictEnum | undefined;
                circleRemainders?: fourSidesStrictEnum | undefined;
                tolerance?: number | undefined;
            }
            class FaceFromMultipleCircleTanWiresDto<T> {
                constructor(circles?: T[], combination?: combinationCirclesForFaceEnum, unify?: boolean, tolerance?: number);
                circles: T[];
                combination?: combinationCirclesForFaceEnum | undefined;
                unify?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class FaceFromMultipleCircleTanWireCollectionsDto<T> {
                constructor(listsOfCircles?: T[][], combination?: combinationCirclesForFaceEnum, unify?: boolean, tolerance?: number);
                listsOfCircles: T[][];
                combination?: combinationCirclesForFaceEnum | undefined;
                unify?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class ZigZagBetweenTwoWiresDto<T> {
                constructor(wire1?: T, wire2?: T, nrZigZags?: number, inverse?: boolean, divideByEqualDistance?: boolean, zigZagsPerEdge?: boolean);
                wire1: T;
                wire2: T;
                nrZigZags?: number | undefined;
                inverse?: boolean | undefined;
                divideByEqualDistance?: boolean | undefined;
                zigZagsPerEdge?: boolean | undefined;
            }
            class WiresBetweenStartEndPointsOfWiresAndEdgesDto<T> {
                constructor(shapes?: T[], wireType?: wireFromPointsTypeEnum, closed?: boolean, tolerance?: number);
                shapes: T[];
                wireType?: wireFromPointsTypeEnum | undefined;
                closed?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class WiresBetweenSubdividedPointsOfWiresAndEdgesDto<T> {
                constructor(shapes?: T[], nrOfDivisions?: number, divideByEqualDistance?: boolean, wireType?: wireFromPointsTypeEnum, closed?: boolean, tolerance?: number);
                shapes: T[];
                nrOfDivisions?: number | undefined;
                divideByEqualDistance?: boolean | undefined;
                wireType?: wireFromPointsTypeEnum | undefined;
                closed?: boolean | undefined;
                tolerance?: number | undefined;
            }
            enum bSplineParametrizationEnum {
                uniform = "uniform",
                chordLength = "chordLength",
                centripetal = "centripetal"
            }
            class InterpolationDto {
                constructor(points?: Base.Point3[], periodic?: boolean, tolerance?: number, parametrization?: bSplineParametrizationEnum, startTangent?: Base.Vector3, endTangent?: Base.Vector3, tangents?: (Base.Vector3 | undefined)[]);
                points: Base.Point3[];
                periodic?: boolean | undefined;
                tolerance?: number | undefined;
                parametrization?: bSplineParametrizationEnum | undefined;
                startTangent?: Base.Vector3 | undefined;
                endTangent?: Base.Vector3 | undefined;
                tangents?: (Base.Vector3 | undefined)[] | undefined;
            }
            class InterpolateSymmetricDto {
                constructor(points?: Base.Point3[], tolerance?: number);
                points: Base.Point3[];
                tolerance?: number | undefined;
            }
            class InterpolateWiresDto {
                constructor(interpolations?: InterpolationDto[], returnCompound?: boolean);
                interpolations: InterpolationDto[];
                returnCompound?: boolean | undefined;
            }
            class BezierDto {
                constructor(points?: Base.Point3[], closed?: boolean, degree?: number, periodic?: boolean);
                points: Base.Point3[];
                closed?: boolean | undefined;
                degree?: number | undefined;
                periodic?: boolean | undefined;
            }
            class BezierWeightsDto {
                constructor(points?: Base.Point3[], weights?: number[], closed?: boolean, periodic?: boolean, degree?: number);
                points: Base.Point3[];
                weights: number[];
                closed?: boolean | undefined;
                periodic?: boolean | undefined;
                degree?: number | undefined;
            }
            class RebuildCurveDegreeDto<T> {
                constructor(shape?: T, degree?: number, tolerance?: number);
                shape: T;
                degree?: number | undefined;
                tolerance?: number | undefined;
            }
            class CurveSeamByParameterDto<T> {
                constructor(shape?: T, parameter?: number);
                shape: T;
                parameter?: number | undefined;
            }
            class CurveSeamByLengthDto<T> {
                constructor(shape?: T, length?: number);
                shape: T;
                length?: number | undefined;
            }
            class RebuildFaceDegreeDto<T> {
                constructor(shape?: T, uDegree?: number, vDegree?: number, tolerance?: number, keepTrim?: boolean);
                shape: T;
                uDegree?: number | undefined;
                vDegree?: number | undefined;
                tolerance?: number | undefined;
                keepTrim?: boolean | undefined;
            }
            class FlipFaceUVDto<T> {
                constructor(shape?: T, swapUV?: boolean, reverseU?: boolean, reverseV?: boolean);
                shape: T;
                swapUV?: boolean | undefined;
                reverseU?: boolean | undefined;
                reverseV?: boolean | undefined;
            }
            class NormalizeFaceParametrizationDto<T> {
                constructor(shape?: T, normalizeU?: boolean, normalizeV?: boolean, samples?: number, tolerance?: number);
                shape: T;
                normalizeU?: boolean | undefined;
                normalizeV?: boolean | undefined;
                samples?: number | undefined;
                tolerance?: number | undefined;
            }
            class BezierWiresDto {
                constructor(bezierWires?: BezierDto[], returnCompound?: boolean);
                bezierWires: BezierDto[];
                returnCompound?: boolean | undefined;
            }
            abstract class DivideSharedDto {
                nrOfDivisions?: number | undefined;
                removeStartPoint?: boolean | undefined;
                removeEndPoint?: boolean | undefined;
            }
            class DivideDto<T> extends DivideSharedDto {
                constructor(shape?: T, nrOfDivisions?: number, removeStartPoint?: boolean, removeEndPoint?: boolean);
                shape: T;
            }
            abstract class ProjectWireSharedDto<U> {
                shape: U;
                direction?: Base.Vector3 | undefined;
            }
            class ProjectWireDto<T, U> extends ProjectWireSharedDto<U> {
                constructor(wire?: T, shape?: U, direction?: Base.Vector3);
                wire: T;
            }
            class ProjectPointsOnShapeDto<T> {
                constructor(points?: Base.Point3[], shape?: T, direction?: Base.Vector3, projectionType?: pointProjectionTypeEnum);
                points: Base.Point3[];
                shape: T;
                direction?: Base.Vector3 | undefined;
                projectionType?: pointProjectionTypeEnum | undefined;
            }
            class WiresToPointsDto<T> {
                constructor(shape?: T, angularDeflection?: number, curvatureDeflection?: number, minimumOfPoints?: number, uTolerance?: number, minimumLength?: number);
                shape: T;
                angularDeflection?: number | undefined;
                curvatureDeflection?: number | undefined;
                minimumOfPoints?: number | undefined;
                uTolerance?: number | undefined;
                minimumLength?: number | undefined;
            }
            class EdgesToPointsDto<T> {
                constructor(shape?: T, angularDeflection?: number, curvatureDeflection?: number, minimumOfPoints?: number, uTolerance?: number, minimumLength?: number);
                shape: T;
                angularDeflection?: number | undefined;
                curvatureDeflection?: number | undefined;
                minimumOfPoints?: number | undefined;
                uTolerance?: number | undefined;
                minimumLength?: number | undefined;
            }
            class ProjectWiresDto<T, U> extends ProjectWireSharedDto<U> {
                constructor(wires?: T[], shape?: U, direction?: Base.Vector3);
                wires: T[];
            }
            class DivideShapesDto<T> extends DivideSharedDto {
                constructor(shapes?: T[], nrOfDivisions?: number, removeStartPoint?: boolean, removeEndPoint?: boolean);
                shapes: T[];
            }
            class DataOnGeometryAtParamDto<T> {
                constructor(shape?: T, param?: number);
                shape: T;
                param?: number | undefined;
            }
            class DataOnGeometryesAtParamDto<T> {
                constructor(shapes?: T[], param?: number);
                shapes: T[];
                param?: number | undefined;
            }
            class PointsOnWireAtEqualLengthDto<T> {
                constructor(shape?: T, length?: number, tryNext?: boolean, includeFirst?: boolean, includeLast?: boolean);
                shape: T;
                length?: number | undefined;
                tryNext?: boolean | undefined;
                includeFirst?: boolean | undefined;
                includeLast?: boolean | undefined;
            }
            class PointsOnWireAtPatternOfLengthsDto<T> {
                constructor(shape?: T, lengths?: number[], tryNext?: boolean, includeFirst?: boolean, includeLast?: boolean);
                shape: T;
                lengths: number[];
                tryNext?: boolean | undefined;
                includeFirst?: boolean | undefined;
                includeLast?: boolean | undefined;
            }
            class DataOnGeometryAtLengthDto<T> {
                constructor(shape?: T, length?: number);
                shape: T;
                length?: number | undefined;
            }
            class DataOnGeometryesAtLengthDto<T> {
                constructor(shapes?: T[], length?: number);
                shapes: T[];
                length?: number | undefined;
            }
            class DataOnGeometryAtLengthsDto<T> {
                constructor(shape?: T, lengths?: number[]);
                shape: T;
                lengths: number[];
            }
            class CircleDto {
                constructor(radius?: number, center?: Base.Point3, direction?: Base.Vector3);
                radius?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class HexagonsInGridDto {
                constructor(width?: number, height?: number, nrHexagonsInHeight?: number, nrHexagonsInWidth?: number, flatTop?: boolean, extendTop?: boolean, extendBottom?: boolean, extendLeft?: boolean, extendRight?: boolean, scalePatternWidth?: number[], scalePatternHeight?: number[], filletPattern?: number[], inclusionPattern?: boolean[]);
                width?: number | undefined;
                height?: number | undefined;
                nrHexagonsInWidth?: number | undefined;
                nrHexagonsInHeight?: number | undefined;
                flatTop?: boolean | undefined;
                extendTop?: boolean | undefined;
                extendBottom?: boolean | undefined;
                extendLeft?: boolean | undefined;
                extendRight?: boolean | undefined;
                scalePatternWidth?: number[] | undefined;
                scalePatternHeight?: number[] | undefined;
                filletPattern?: number[] | undefined;
                inclusionPattern?: boolean[] | undefined;
            }
            class LoftDto<T> {
                constructor(shapes?: T[], makeSolid?: boolean);
                shapes: T[];
                makeSolid?: boolean | undefined;
            }
            class LoftAdvancedDto<T> {
                constructor(shapes?: T[], makeSolid?: boolean, closed?: boolean, periodic?: boolean, straight?: boolean, nrPeriodicSections?: number, useSmoothing?: boolean, maxUDegree?: number, tolerance?: number, parType?: approxParametrizationTypeEnum, startVertex?: Base.Point3, endVertex?: Base.Point3);
                shapes: T[];
                makeSolid?: boolean | undefined;
                closed?: boolean | undefined;
                periodic?: boolean | undefined;
                straight?: boolean | undefined;
                nrPeriodicSections?: number | undefined;
                useSmoothing?: boolean | undefined;
                maxUDegree?: number | undefined;
                tolerance?: number | undefined;
                parType?: approxParametrizationTypeEnum | undefined;
                startVertex?: Base.Point3 | undefined;
                endVertex?: Base.Point3 | undefined;
            }
            class OffsetDto<T, U> {
                constructor(shape?: T, face?: U, distance?: number, tolerance?: number);
                shape: T;
                face?: U | undefined;
                distance?: number | undefined;
                tolerance?: number | undefined;
            }
            class OffsetAdvancedDto<T, U> {
                constructor(shape?: T, face?: U, distance?: number, tolerance?: number, joinType?: joinTypeEnum, removeIntEdges?: boolean);
                shape: T;
                face?: U | undefined;
                distance?: number | undefined;
                tolerance?: number | undefined;
                joinType?: joinTypeEnum | undefined;
                removeIntEdges?: boolean | undefined;
            }
            class RevolveDto<T> {
                constructor(shape?: T, angle?: number, direction?: Base.Vector3, copy?: boolean);
                shape: T;
                angle?: number | undefined;
                direction?: Base.Vector3 | undefined;
                copy?: boolean | undefined;
            }
            class ShapeShapesDto<T, U> {
                constructor(shape?: T, shapes?: U[]);
                shape: T;
                shapes: U[];
            }
            class WiresOnFaceDto<T, U> {
                constructor(wires?: T[], face?: U);
                wires: T[];
                face: U;
            }
            abstract class PipeWireCylindricalSharedDto {
                radius?: number | undefined;
                makeSolid?: boolean | undefined;
                trihedronEnum?: geomFillTrihedronEnum | undefined;
                forceApproxC1?: boolean | undefined;
                bendRadius?: number | undefined;
            }
            class PipeWiresCylindricalDto<T> extends PipeWireCylindricalSharedDto {
                constructor(shapes?: T[], radius?: number, makeSolid?: boolean, trihedronEnum?: geomFillTrihedronEnum, forceApproxC1?: boolean, bendRadius?: number);
                shapes: T[];
            }
            class PipeWireCylindricalDto<T> extends PipeWireCylindricalSharedDto {
                constructor(shape?: T, radius?: number, makeSolid?: boolean, trihedronEnum?: geomFillTrihedronEnum, forceApproxC1?: boolean, bendRadius?: number);
                shape: T;
            }
            class PipePolygonWireNGonDto<T> {
                constructor(shape?: T, radius?: number, nrCorners?: number, makeSolid?: boolean, trihedronEnum?: geomFillTrihedronEnum, forceApproxC1?: boolean);
                shape: T;
                radius?: number | undefined;
                nrCorners?: number | undefined;
                makeSolid?: boolean | undefined;
                trihedronEnum?: geomFillTrihedronEnum | undefined;
                forceApproxC1?: boolean | undefined;
            }
            class ExtrudeDto<T> {
                constructor(shape?: T, direction?: Base.Vector3);
                shape: T;
                direction?: Base.Vector3 | undefined;
            }
            class ExtrudeShapesDto<T> {
                constructor(shapes?: T[], direction?: Base.Vector3);
                shapes: T[];
                direction?: Base.Vector3 | undefined;
            }
            class SplitDto<T> {
                constructor(shape?: T, shapes?: T[]);
                shape: T;
                shapes: T[];
                localFuzzyTolerance?: number | undefined;
                nonDestructive?: boolean | undefined;
            }
            class UnionDto<T> {
                constructor(shapes?: T[], keepEdges?: boolean, strategy?: booleanStrategyEnum);
                shapes: T[];
                keepEdges?: boolean | undefined;
                strategy?: booleanStrategyEnum | undefined;
            }
            class DifferenceDto<T> {
                constructor(shape?: T, shapes?: T[], keepEdges?: boolean, strategy?: booleanStrategyEnum);
                shape: T;
                shapes: T[];
                keepEdges?: boolean | undefined;
                strategy?: booleanStrategyEnum | undefined;
            }
            class IntersectionDto<T> {
                constructor(shapes?: T[], keepEdges?: boolean);
                shapes: T[];
                keepEdges?: boolean | undefined;
            }
            class ShapeDto<T> {
                constructor(shape?: T);
                shape: T;
            }
            class MeshMeshIntersectionTwoShapesDto<T> {
                constructor(shape1?: T, shape2?: T, precision1?: number, precision2?: number);
                shape1: T;
                precision1?: number | undefined;
                shape2: T;
                precision2?: number | undefined;
            }
            class MeshMeshesIntersectionOfShapesDto<T> {
                constructor(shape?: T, shapes?: T[], precision?: number, precisionShapes?: number[]);
                shape: T;
                precision?: number | undefined;
                shapes: T[];
                precisionShapes?: number[] | undefined;
            }
            class CompareShapesDto<T> {
                constructor(shape?: T, otherShape?: T);
                shape: T;
                otherShape: T;
            }
            class FixSmallEdgesInWireDto<T> {
                constructor(shape?: T, lockvtx?: boolean, precsmall?: number);
                shape: T;
                lockvtx?: boolean | undefined;
                precsmall?: number | undefined;
            }
            class BasicShapeRepairDto<T> {
                constructor(shape?: T, precision?: number, maxTolerance?: number, minTolerance?: number);
                shape: T;
                precision?: number | undefined;
                maxTolerance?: number | undefined;
                minTolerance?: number | undefined;
            }
            class ShapeWithToleranceDto<T> {
                constructor(shape?: T, tolerance?: number);
                shape: T;
                tolerance?: number | undefined;
            }
            class ShapeIndexDto<T> {
                constructor(shape?: T, index?: number);
                shape: T;
                index?: number | undefined;
            }
            class EdgeIndexDto<T> {
                constructor(shape?: T, index?: number);
                shape: T;
                index?: number | undefined;
            }
            class RotationExtrudeDto<T> {
                constructor(shape?: T, height?: number, angle?: number, makeSolid?: boolean);
                shape: T;
                height?: number | undefined;
                angle?: number | undefined;
                makeSolid?: boolean | undefined;
            }
            class ThickSolidByJoinDto<T> {
                constructor(shape?: T, shapes?: T[], offset?: number, tolerance?: number, intersection?: boolean, selfIntersection?: boolean, joinType?: joinTypeEnum, removeIntEdges?: boolean);
                shape: T;
                shapes: T[];
                offset?: number | undefined;
                tolerance?: number | undefined;
                intersection?: boolean | undefined;
                selfIntersection?: boolean | undefined;
                joinType?: joinTypeEnum | undefined;
                removeIntEdges?: boolean | undefined;
            }
            class ThickenPlanarShellDto<T> {
                constructor(shape?: T, thickness?: number, thicknesses?: number[], side?: planarThickenSideEnum, output?: planarThickenOutputEnum, cuttingHoles?: planarThickenCuttingHolesEnum);
                shape: T;
                thickness?: number | undefined;
                thicknesses?: number[] | undefined;
                side?: planarThickenSideEnum | undefined;
                output?: planarThickenOutputEnum | undefined;
                cuttingHoles?: planarThickenCuttingHolesEnum | undefined;
            }
            class TransformDto<T> {
                constructor(shape?: T, translation?: Base.Vector3, rotationAxis?: Base.Vector3, rotationAngle?: number, scaleFactor?: number);
                shape: T;
                translation?: Base.Vector3 | undefined;
                rotationAxis?: Base.Vector3 | undefined;
                rotationAngle?: number | undefined;
                scaleFactor?: number | undefined;
            }
            class TransformShapesDto<T> {
                constructor(shapes?: T[], translations?: Base.Vector3[], rotationAxes?: Base.Vector3[], rotationAngles?: number[], scaleFactors?: number[]);
                shapes: T[];
                translations?: Base.Vector3[] | undefined;
                rotationAxes?: Base.Vector3[] | undefined;
                rotationAngles?: number[] | undefined;
                scaleFactors?: number[] | undefined;
            }
            class TranslateDto<T> {
                constructor(shape?: T, translation?: Base.Vector3);
                shape: T;
                translation?: Base.Vector3 | undefined;
            }
            class TranslateShapesDto<T> {
                constructor(shapes?: T[], translations?: Base.Vector3[]);
                shapes: T[];
                translations?: Base.Vector3[] | undefined;
            }
            class AlignNormAndAxisDto<T> {
                constructor(shape?: T, fromOrigin?: Base.Point3, fromNorm?: Base.Vector3, fromAx?: Base.Vector3, toOrigin?: Base.Point3, toNorm?: Base.Vector3, toAx?: Base.Vector3);
                shape: T;
                fromOrigin?: Base.Point3 | undefined;
                fromNorm?: Base.Vector3 | undefined;
                fromAx?: Base.Vector3 | undefined;
                toOrigin?: Base.Point3 | undefined;
                toNorm?: Base.Vector3 | undefined;
                toAx?: Base.Vector3 | undefined;
            }
            class AlignDto<T> {
                constructor(shape?: T, fromOrigin?: Base.Point3, fromDirection?: Base.Vector3, toOrigin?: Base.Point3, toDirection?: Base.Vector3);
                shape: T;
                fromOrigin?: Base.Point3 | undefined;
                fromDirection?: Base.Vector3 | undefined;
                toOrigin?: Base.Point3 | undefined;
                toDirection?: Base.Vector3 | undefined;
            }
            class AlignShapesDto<T> {
                constructor(shapes?: T[], fromOrigins?: Base.Vector3[], fromDirections?: Base.Vector3[], toOrigins?: Base.Vector3[], toDirections?: Base.Vector3[]);
                shapes: T[];
                fromOrigins?: Base.Point3[] | undefined;
                fromDirections?: Base.Vector3[] | undefined;
                toOrigins?: Base.Point3[] | undefined;
                toDirections?: Base.Vector3[] | undefined;
            }
            class MirrorDto<T> {
                constructor(shape?: T, origin?: Base.Point3, direction?: Base.Vector3);
                shape: T;
                origin?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class MirrorShapesDto<T> {
                constructor(shapes?: T[], origins?: Base.Point3[], directions?: Base.Vector3[]);
                shapes: T[];
                origins?: Base.Point3[] | undefined;
                directions?: Base.Vector3[] | undefined;
            }
            class MirrorAlongNormalDto<T> {
                constructor(shape?: T, origin?: Base.Point3, normal?: Base.Vector3);
                shape: T;
                origin?: Base.Point3 | undefined;
                normal?: Base.Vector3 | undefined;
            }
            class MirrorAlongNormalShapesDto<T> {
                constructor(shapes?: T[], origins?: Base.Point3[], normals?: Base.Vector3[]);
                shapes: T[];
                origins?: Base.Point3[] | undefined;
                normals?: Base.Vector3[] | undefined;
            }
            class AlignAndTranslateDto<T> {
                constructor(shape?: T, direction?: Base.Vector3, center?: Base.Vector3);
                shape: T;
                direction?: Base.Vector3 | undefined;
                center?: Base.Vector3 | undefined;
            }
            class UnifySameDomainDto<T> {
                constructor(shape?: T, unifyEdges?: boolean, unifyFaces?: boolean, concatBSplines?: boolean);
                shape: T;
                unifyEdges?: boolean | undefined;
                unifyFaces?: boolean | undefined;
                concatBSplines?: boolean | undefined;
            }
            class FilterFacesPointsDto<T> {
                constructor(shapes?: T[], points?: Base.Point3[], tolerance?: number, useBndBox?: boolean, gapTolerance?: number, keepIn?: boolean, keepOn?: boolean, keepOut?: boolean, keepUnknown?: boolean, flatPointsArray?: boolean);
                shapes: T[];
                points: Base.Point3[];
                tolerance?: number | undefined;
                useBndBox?: boolean | undefined;
                gapTolerance?: number | undefined;
                keepIn?: boolean | undefined;
                keepOn?: boolean | undefined;
                keepOut?: boolean | undefined;
                keepUnknown?: boolean | undefined;
                flatPointsArray?: boolean | undefined;
            }
            class FilterFacePointsDto<T> {
                constructor(shape?: T, points?: Base.Point3[], tolerance?: number, useBndBox?: boolean, gapTolerance?: number, keepIn?: boolean, keepOn?: boolean, keepOut?: boolean, keepUnknown?: boolean);
                shape: T;
                points: Base.Point3[];
                tolerance?: number | undefined;
                useBndBox?: boolean | undefined;
                gapTolerance?: number | undefined;
                keepIn?: boolean | undefined;
                keepOn?: boolean | undefined;
                keepOut?: boolean | undefined;
                keepUnknown?: boolean | undefined;
            }
            class FilterSolidPointsDto<T> {
                constructor(shape?: T, points?: Base.Point3[], tolerance?: number, keepIn?: boolean, keepOn?: boolean, keepOut?: boolean, keepUnknown?: boolean);
                shape: T;
                points: Base.Point3[];
                tolerance?: number | undefined;
                keepIn?: boolean | undefined;
                keepOn?: boolean | undefined;
                keepOut?: boolean | undefined;
                keepUnknown?: boolean | undefined;
            }
            class AlignAndTranslateShapesDto<T> {
                constructor(shapes?: T[], directions?: Base.Vector3[], centers?: Base.Vector3[]);
                shapes: T[];
                directions?: Base.Vector3[] | undefined;
                centers?: Base.Vector3[] | undefined;
            }
            class RotateDto<T> {
                constructor(shape?: T, axis?: Base.Vector3, angle?: number);
                shape: T;
                axis?: Base.Vector3 | undefined;
                angle?: number | undefined;
            }
            class RotateAroundCenterDto<T> {
                constructor(shape?: T, angle?: number, center?: Base.Point3, axis?: Base.Vector3);
                shape: T;
                angle?: number | undefined;
                center?: Base.Point3 | undefined;
                axis?: Base.Vector3 | undefined;
            }
            class RotateShapesDto<T> {
                constructor(shapes?: T[], axes?: Base.Vector3[], angles?: number[]);
                shapes: T[];
                axes?: Base.Vector3[] | undefined;
                angles?: number[] | undefined;
            }
            class RotateAroundCenterShapesDto<T> {
                constructor(shapes?: T[], angles?: number[], centers?: Base.Point3[], axes?: Base.Vector3[]);
                shapes: T[];
                angles?: number[] | undefined;
                centers?: Base.Point3[] | undefined;
                axes?: Base.Vector3[] | undefined;
            }
            class ScaleDto<T> {
                constructor(shape?: T, factor?: number);
                shape: T;
                factor?: number | undefined;
            }
            class ScaleShapesDto<T> {
                constructor(shapes?: T[], factors?: number[]);
                shapes: T[];
                factors?: number[] | undefined;
            }
            class Scale3DDto<T> {
                constructor(shape?: T, scale?: Base.Vector3, center?: Base.Point3);
                shape: T;
                scale?: Base.Vector3 | undefined;
                center?: Base.Point3 | undefined;
            }
            class Scale3DShapesDto<T> {
                constructor(shapes?: T[], scales?: Base.Vector3[], centers?: Base.Point3[]);
                shapes: T[];
                scales?: Base.Vector3[] | undefined;
                centers?: Base.Point3[] | undefined;
            }
            class TransformByMatrixDto<T> {
                constructor(shape?: T, transformation?: Base.TransformMatrix | Base.TransformMatrixes);
                shape: T;
                transformation: Base.TransformMatrix | Base.TransformMatrixes;
            }
            class TransformShapesByMatrixDto<T> {
                constructor(shapes?: T[], transformation?: Base.TransformMatrix | Base.TransformMatrixes);
                shapes: T[];
                transformation: Base.TransformMatrix | Base.TransformMatrixes;
            }
            class ShapeTransformQueryDto<T> {
                constructor(shape?: T);
                shape: T;
            }
            class ScaleFromCenterDto<T> {
                constructor(shape?: T, factor?: number, center?: Base.Point3);
                shape: T;
                factor?: number | undefined;
                center?: Base.Point3 | undefined;
            }
            class MirrorAboutPointDto<T> {
                constructor(shape?: T, point?: Base.Point3);
                shape: T;
                point?: Base.Point3 | undefined;
            }
            class RotateByQuaternionDto<T> {
                constructor(shape?: T, quaternion?: [
                    number,
                    number,
                    number,
                    number
                ]);
                shape: T;
                quaternion?: [
                    number,
                    number,
                    number,
                    number
                ] | undefined;
            }
            class ComposeTransformDto {
                constructor(translation?: Base.Vector3, rotation?: Base.Vector3, scale?: number);
                translation?: Base.Vector3 | undefined;
                rotation?: Base.Vector3 | undefined;
                scale?: number | undefined;
            }
            class MultiplyTransformsDto {
                constructor(transformation?: Base.TransformMatrix | Base.TransformMatrixes);
                transformation: Base.TransformMatrix | Base.TransformMatrixes;
            }
            class InvertTransformDto {
                constructor(transformation?: Base.TransformMatrix);
                transformation: Base.TransformMatrix;
            }
            class TranslationToMatrixDto {
                constructor(translation?: Base.Vector3);
                translation?: Base.Vector3 | undefined;
            }
            class RotationAxisAngleToMatrixDto {
                constructor(axis?: Base.Vector3, angle?: number, center?: Base.Point3);
                axis?: Base.Vector3 | undefined;
                angle?: number | undefined;
                center?: Base.Point3 | undefined;
            }
            class ScaleUniformToMatrixDto {
                constructor(factor?: number, center?: Base.Point3);
                factor?: number | undefined;
                center?: Base.Point3 | undefined;
            }
            class MirrorPointToMatrixDto {
                constructor(point?: Base.Point3);
                point?: Base.Point3 | undefined;
            }
            class MirrorAxisToMatrixDto {
                constructor(origin?: Base.Point3, direction?: Base.Vector3);
                origin?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class MirrorPlaneToMatrixDto {
                constructor(origin?: Base.Point3, normal?: Base.Vector3);
                origin?: Base.Point3 | undefined;
                normal?: Base.Vector3 | undefined;
            }
            class QuaternionToMatrixDto {
                constructor(quaternion?: [
                    number,
                    number,
                    number,
                    number
                ]);
                quaternion?: [
                    number,
                    number,
                    number,
                    number
                ] | undefined;
            }
            interface ShapeTransformInfo {
                matrix: Base.TransformMatrix;
                translation: Base.Point3;
                quaternion: [
                    number,
                    number,
                    number,
                    number
                ];
                scale: number;
            }
            enum brepGraphNodeKindEnum {
                solid = "solid",
                shell = "shell",
                face = "face",
                wire = "wire",
                edge = "edge",
                vertex = "vertex",
                compound = "compound",
                compsolid = "compsolid"
            }
            class BRepGraphReconstructDto<T> {
                constructor(shape?: T, kind?: brepGraphNodeKindEnum, index?: number);
                shape: T;
                kind?: brepGraphNodeKindEnum | undefined;
                index?: number | undefined;
            }
            class BRepGraphNodeOfShapeDto<T> {
                constructor(shape?: T, subShape?: T);
                shape: T;
                subShape: T;
            }
            class FilletCornerByPointDto<T> {
                constructor(shape?: T, points?: Base.Point3[], radius?: number, taperFactor?: number, snapTolerance?: number, mode?: cornerModeEnum);
                shape: T;
                points?: Base.Point3[] | undefined;
                radius?: number | undefined;
                taperFactor?: number | undefined;
                snapTolerance?: number | undefined;
                mode?: cornerModeEnum | undefined;
            }
            class ChamferCornerByPointDto<T> {
                constructor(shape?: T, points?: Base.Point3[], distance?: number, angle?: number, snapTolerance?: number, mode?: cornerModeEnum);
                shape: T;
                points?: Base.Point3[] | undefined;
                distance?: number | undefined;
                angle?: number | undefined;
                snapTolerance?: number | undefined;
                mode?: cornerModeEnum | undefined;
            }
            class ClassifyCornerByPointDto<T> {
                constructor(shape?: T, points?: Base.Point3[], snapTolerance?: number);
                shape: T;
                points?: Base.Point3[] | undefined;
                snapTolerance?: number | undefined;
            }
            class Chamfer2dVertexDto<T> {
                constructor(shape?: T, distance?: number, angle?: number, indexes?: number[]);
                shape: T;
                distance?: number | undefined;
                angle?: number | undefined;
                indexes?: number[] | undefined;
            }
            class DraftAngleDto<T, U> {
                constructor(shape?: T, faces?: U[], direction?: Base.Vector3, angle?: number, neutralPlaneOrigin?: Base.Point3, neutralPlaneDirection?: Base.Vector3, flag?: boolean);
                shape: T;
                faces: U[];
                direction?: Base.Vector3 | undefined;
                angle?: number | undefined;
                neutralPlaneOrigin?: Base.Point3 | undefined;
                neutralPlaneDirection?: Base.Vector3 | undefined;
                flag?: boolean | undefined;
            }
            class MakeDraftDto<T> {
                constructor(shape?: T, direction?: Base.Vector3, angle?: number, lengthMax?: number, internal?: boolean);
                shape: T;
                direction?: Base.Vector3 | undefined;
                angle?: number | undefined;
                lengthMax?: number | undefined;
                internal?: boolean | undefined;
            }
            class MakeDraftToShapeDto<T> {
                constructor(shape?: T, direction?: Base.Vector3, angle?: number, stopShape?: T, keepOut?: boolean, internal?: boolean);
                shape: T;
                direction?: Base.Vector3 | undefined;
                angle?: number | undefined;
                stopShape: T;
                keepOut?: boolean | undefined;
                internal?: boolean | undefined;
            }
            class ShapeToMeshDto<T> {
                constructor(shape?: T, precision?: number, adjustYtoZ?: boolean, computeMetadata?: boolean, keepMeshData?: boolean, allowQualityDecrease?: boolean, forceFaceDeflection?: boolean, isoCurvesU?: number, isoCurvesV?: number, surfaceAnalysis?: surfaceAnalysisEnum, draftDirection?: Base.Vector3, angularDeflection?: number, relativeDeflection?: boolean, precisionShare?: number, upAxis?: Base.upAxisConversionEnum);
                shape: T;
                precision?: number | undefined;
                angularDeflection?: number | undefined;
                relativeDeflection?: boolean | undefined;
                precisionShare?: number | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustYtoZ?: boolean | undefined;
                computeMetadata?: boolean | undefined;
                keepMeshData?: boolean | undefined;
                allowQualityDecrease?: boolean | undefined;
                forceFaceDeflection?: boolean | undefined;
                isoCurvesU?: number | undefined;
                isoCurvesV?: number | undefined;
                surfaceAnalysis?: surfaceAnalysisEnum | undefined;
                draftDirection?: Base.Vector3 | undefined;
            }
            class ShapeFacesToPolygonPointsDto<T> {
                constructor(shape?: T, precision?: number, adjustYtoZ?: boolean, reversedPoints?: boolean, upAxis?: Base.upAxisConversionEnum);
                shape: T;
                precision?: number | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustYtoZ?: boolean | undefined;
                reversedPoints?: boolean | undefined;
            }
            class ShapeToManifoldMeshDto<T> {
                constructor(shape?: T, precision?: number);
                shape: T;
                precision?: number | undefined;
            }
            class ShapesToMeshesDto<T> {
                constructor(shapes?: T[], precision?: number, adjustYtoZ?: boolean, computeMetadata?: boolean, keepMeshData?: boolean, allowQualityDecrease?: boolean, forceFaceDeflection?: boolean, isoCurvesU?: number, isoCurvesV?: number, surfaceAnalysis?: surfaceAnalysisEnum, draftDirection?: Base.Vector3, angularDeflection?: number, relativeDeflection?: boolean, precisionShare?: number, upAxis?: Base.upAxisConversionEnum);
                shapes: T[];
                precision?: number | undefined;
                angularDeflection?: number | undefined;
                relativeDeflection?: boolean | undefined;
                precisionShare?: number | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustYtoZ?: boolean | undefined;
                computeMetadata?: boolean | undefined;
                keepMeshData?: boolean | undefined;
                allowQualityDecrease?: boolean | undefined;
                forceFaceDeflection?: boolean | undefined;
                isoCurvesU?: number | undefined;
                isoCurvesV?: number | undefined;
                surfaceAnalysis?: surfaceAnalysisEnum | undefined;
                draftDirection?: Base.Vector3 | undefined;
            }
            class DocToMeshDto<U> {
                constructor(document?: U, precision?: number, adjustYtoZ?: boolean, computeMetadata?: boolean, keepMeshData?: boolean, allowQualityDecrease?: boolean, forceFaceDeflection?: boolean, angularDeflection?: number, relativeDeflection?: boolean, upAxis?: Base.upAxisConversionEnum);
                document: U;
                precision?: number | undefined;
                angularDeflection?: number | undefined;
                relativeDeflection?: boolean | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustYtoZ?: boolean | undefined;
                computeMetadata?: boolean | undefined;
                keepMeshData?: boolean | undefined;
                allowQualityDecrease?: boolean | undefined;
                forceFaceDeflection?: boolean | undefined;
            }
            class DocToMeshesDto<U> {
                constructor(document?: U, precision?: number, adjustYtoZ?: boolean, computeMetadata?: boolean, keepMeshData?: boolean, allowQualityDecrease?: boolean, forceFaceDeflection?: boolean, angularDeflection?: number, relativeDeflection?: boolean, upAxis?: Base.upAxisConversionEnum);
                document: U;
                precision?: number | undefined;
                angularDeflection?: number | undefined;
                relativeDeflection?: boolean | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustYtoZ?: boolean | undefined;
                computeMetadata?: boolean | undefined;
                keepMeshData?: boolean | undefined;
                allowQualityDecrease?: boolean | undefined;
                forceFaceDeflection?: boolean | undefined;
            }
            class SaveStepDto<T> {
                constructor(shape?: T, fileName?: string, adjustYtoZ?: boolean, tryDownload?: boolean, unit?: Base.unitOfLengthEnum, upAxis?: Base.upAxisConversionEnum);
                shape: T;
                fileName?: string | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustYtoZ?: boolean | undefined;
                fromRightHanded?: boolean | undefined;
                tryDownload?: boolean | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class SaveStlDto<T> {
                constructor(shape?: T, fileName?: string, precision?: number, adjustYtoZ?: boolean, tryDownload?: boolean, binary?: boolean, upAxis?: Base.upAxisConversionEnum);
                shape: T;
                fileName?: string | undefined;
                precision?: number | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustYtoZ?: boolean | undefined;
                tryDownload?: boolean | undefined;
                binary?: boolean | undefined;
            }
            class ShapeToDxfPathsDto<T> {
                constructor(shape?: T, angularDeflection?: number, curvatureDeflection?: number, minimumOfPoints?: number, uTolerance?: number, minimumLength?: number, exactCurves?: boolean);
                shape: T;
                angularDeflection?: number | undefined;
                curvatureDeflection?: number | undefined;
                minimumOfPoints?: number | undefined;
                uTolerance?: number | undefined;
                minimumLength?: number | undefined;
                exactCurves?: boolean | undefined;
            }
            class DxfPathsWithLayerDto {
                constructor(paths?: IO.DrawingPathDto[], layer?: string, color?: Base.Color, lineType?: IO.lineTypeEnum);
                paths: IO.DrawingPathDto[];
                layer?: string | undefined;
                color?: Base.Color | undefined;
                lineType?: IO.lineTypeEnum | undefined;
            }
            class DxfPathsPartsListDto {
                constructor(pathsParts?: IO.DrawingPartDto[], colorFormat?: dxfColorFormatEnum, acadVersion?: dxfAcadVersionEnum, tryDownload?: boolean, unit?: Base.unitOfLengthEnum, curveTolerance?: number);
                pathsParts: IO.DrawingPartDto[];
                colorFormat?: dxfColorFormatEnum | undefined;
                acadVersion?: dxfAcadVersionEnum | undefined;
                curveTolerance?: number | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                fileName?: string | undefined;
                tryDownload?: boolean | undefined;
            }
            class SvgLayerDto<T> {
                constructor(shapes?: T[], layer?: string, color?: Base.Color, lineType?: IO.lineTypeEnum);
                shapes: T[];
                layer?: string | undefined;
                color?: Base.Color | undefined;
                lineType?: IO.lineTypeEnum | undefined;
            }
            class SvgLayersDto<T> {
                constructor(layers?: SvgLayerDto<T>[], unit?: Base.unitOfLengthEnum, strokeWidth?: number, margin?: number, tolerance?: number, fileName?: string, tryDownload?: boolean);
                layers: SvgLayerDto<T>[];
                unit?: Base.unitOfLengthEnum | undefined;
                strokeWidth?: number | undefined;
                margin?: number | undefined;
                tolerance?: number | undefined;
                fileName?: string | undefined;
                tryDownload?: boolean | undefined;
            }
            class ImportStepIgesFromTextDto {
                constructor(text?: string, fileType?: fileTypeEnum, adjustZtoY?: boolean, unit?: Base.unitOfLengthEnum, upAxis?: Base.upAxisConversionEnum);
                text: string;
                fileType?: fileTypeEnum | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustZtoY?: boolean | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class ImportStepIgesDto {
                constructor(assetFile?: File, adjustZtoY?: boolean, unit?: Base.unitOfLengthEnum, upAxis?: Base.upAxisConversionEnum);
                assetFile: File;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustZtoY?: boolean | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class LoadStepOrIgesDto {
                constructor(filetext?: string | ArrayBuffer, fileName?: string, adjustZtoY?: boolean, unit?: Base.unitOfLengthEnum, upAxis?: Base.upAxisConversionEnum);
                filetext: string | ArrayBuffer;
                fileName?: string | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustZtoY?: boolean | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class FileLengthUnitDto {
                constructor(filetext?: string | ArrayBuffer, fileName?: string);
                filetext: string | ArrayBuffer;
                fileName?: string | undefined;
            }
            class ParseStepAssemblyToJsonDto {
                constructor(stepData?: string | ArrayBuffer | Uint8Array | File | Blob);
                stepData: string | ArrayBuffer | Uint8Array | File | Blob;
            }
            class ConvertStepToGltfDto {
                constructor(stepData?: string | ArrayBuffer | Uint8Array | File | Blob);
                stepData: string | ArrayBuffer | Uint8Array | File | Blob;
                meshPrecision?: number | undefined;
                meshAngle?: number | undefined;
                meshRelative?: boolean | undefined;
                internalVerticesMode?: boolean | undefined;
                controlSurfaceDeflection?: boolean | undefined;
            }
            class ConvertStepToGltfWithDracoDto extends ConvertStepToGltfDto {
                constructor(stepData?: string | ArrayBuffer | Uint8Array | File | Blob);
                useDraco?: boolean | undefined;
                dracoCompressionLevel?: number | undefined;
                dracoQuantizePositionBits?: number | undefined;
                dracoQuantizeNormalBits?: number | undefined;
                dracoQuantizeTexcoordBits?: number | undefined;
                dracoQuantizeColorBits?: number | undefined;
                dracoQuantizeGenericBits?: number | undefined;
                dracoUnifiedQuantization?: boolean | undefined;
            }
            enum gltfNameFormatEnum {
                empty = "empty",
                product = "product",
                instance = "instance",
                instanceOrProduct = "instanceOrProduct",
                productOrInstance = "productOrInstance",
                productAndInstance = "productAndInstance",
                productAndInstanceAndOcaf = "productAndInstanceAndOcaf"
            }
            enum gltfTransformFormatEnum {
                compact = "compact",
                mat4 = "mat4",
                trs = "trs"
            }
            class ConvertStepToGltfAdvancedDto {
                constructor(stepData?: string | ArrayBuffer | Uint8Array | File | Blob);
                stepData: string | ArrayBuffer | Uint8Array | File | Blob;
                readColors?: boolean | undefined;
                readNames?: boolean | undefined;
                readMaterials?: boolean | undefined;
                readLayers?: boolean | undefined;
                readProps?: boolean | undefined;
                meshDeflection?: number | undefined;
                meshAngle?: number | undefined;
                meshParallel?: boolean | undefined;
                faceCountThreshold?: number | undefined;
                meshRelative?: boolean | undefined;
                internalVerticesMode?: boolean | undefined;
                controlSurfaceDeflection?: boolean | undefined;
                mergeFaces?: boolean | undefined;
                splitIndices16?: boolean | undefined;
                parallelWrite?: boolean | undefined;
                embedTextures?: boolean | undefined;
                forceUVExport?: boolean | undefined;
                nodeNameFormat?: gltfNameFormatEnum | undefined;
                meshNameFormat?: gltfNameFormatEnum | undefined;
                transformFormat?: gltfTransformFormatEnum | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustZtoY?: boolean | undefined;
                scale?: number | undefined;
            }
            class ConvertStepToGltfAdvancedWithDracoDto extends ConvertStepToGltfAdvancedDto {
                constructor(stepData?: string | ArrayBuffer | Uint8Array | File | Blob);
                useDraco?: boolean | undefined;
                dracoCompressionLevel?: number | undefined;
                dracoQuantizePositionBits?: number | undefined;
                dracoQuantizeNormalBits?: number | undefined;
                dracoQuantizeTexcoordBits?: number | undefined;
                dracoQuantizeColorBits?: number | undefined;
                dracoQuantizeGenericBits?: number | undefined;
                dracoUnifiedQuantization?: boolean | undefined;
            }
            class BuildAssemblyDocumentDto<T, D> {
                constructor(structure?: Models.OCCT.AssemblyStructureDef<T>, existingDocument?: D, sourceDocuments?: D[]);
                structure: Models.OCCT.AssemblyStructureDef<T>;
                existingDocument?: D | undefined;
                sourceDocuments?: D[] | undefined;
            }
            class CreateAssemblyPartDto<T> {
                constructor(id?: string, shape?: T, name?: string, colorRgba?: Base.ColorRGBA);
                id: string;
                shape: T;
                name: string;
                colorRgba?: Base.ColorRGBA | undefined;
            }
            class CreateAssemblyNodeDto {
                constructor(id?: string, name?: string, parentId?: string, colorRgba?: Base.ColorRGBA, matrix?: Base.TransformMatrix | Base.TransformMatrixes);
                id: string;
                name: string;
                parentId?: string | undefined;
                colorRgba?: Base.ColorRGBA | undefined;
                matrix?: Base.TransformMatrix | Base.TransformMatrixes | undefined;
            }
            class CreateInstanceNodeDto {
                constructor(id?: string, partId?: string, name?: string, parentId?: string, translation?: Base.Point3, rotation?: Base.Vector3, scale?: number, colorRgba?: Base.ColorRGBA, matrix?: Base.TransformMatrix | Base.TransformMatrixes);
                id: string;
                partId: string;
                name: string;
                parentId?: string | undefined;
                translation?: Base.Point3 | undefined;
                rotation?: Base.Vector3 | undefined;
                scale?: number | undefined;
                colorRgba?: Base.ColorRGBA | undefined;
                matrix?: Base.TransformMatrix | Base.TransformMatrixes | undefined;
            }
            class CreatePartUpdateDto<T> {
                constructor(label?: string, shape?: T, name?: string, colorRgba?: Base.ColorRGBA);
                label: string;
                shape?: T | undefined;
                name?: string | undefined;
                colorRgba?: Base.ColorRGBA | undefined;
            }
            class CombineAssemblyStructureDto<T> {
                constructor(parts?: Models.OCCT.AssemblyPartDef<T>[], nodes?: Models.OCCT.AssemblyNodeDef[], removals?: string[], partUpdates?: Models.OCCT.AssemblyPartUpdateDef<T>[], clearDocument?: boolean, loadedParts?: Models.OCCT.AssemblyLoadedPartDef[]);
                parts?: Models.OCCT.AssemblyPartDef<T>[] | undefined;
                nodes?: Models.OCCT.AssemblyNodeDef[] | undefined;
                removals?: string[] | undefined;
                partUpdates?: Models.OCCT.AssemblyPartUpdateDef<T>[] | undefined;
                clearDocument?: boolean | undefined;
                loadedParts?: Models.OCCT.AssemblyLoadedPartDef[] | undefined;
            }
            class CreateImportedPartDto {
                constructor(id?: string, sourceDocumentIndex?: number, sourceLabel?: string, name?: string, colorRgba?: Base.ColorRGBA);
                id: string;
                sourceDocumentIndex?: number | undefined;
                sourceLabel?: string | undefined;
                name?: string | undefined;
                colorRgba?: Base.ColorRGBA | undefined;
            }
            abstract class SetDocLabelColorSharedDto<T> {
                document: T;
                r?: number | undefined;
                g?: number | undefined;
                b?: number | undefined;
                a?: number | undefined;
            }
            class SetDocLabelColorDto<T> extends SetDocLabelColorSharedDto<T> {
                constructor(document?: T, label?: string, r?: number, g?: number, b?: number, a?: number);
                label: string;
            }
            class SetDocLabelColorsDto<T> extends SetDocLabelColorSharedDto<T> {
                constructor(document?: T, labels?: string[], r?: number, g?: number, b?: number, a?: number);
                labels: string[];
            }
            abstract class SetDocLabelNameSharedDto<T> {
                document: T;
            }
            class SetDocLabelNameDto<T> extends SetDocLabelNameSharedDto<T> {
                constructor(document?: T, label?: string, name?: string);
                label: string;
                name?: string | undefined;
            }
            class SetDocLabelNamesDto<T> extends SetDocLabelNameSharedDto<T> {
                constructor(document?: T, labels?: string[], names?: string[]);
                labels: string[];
                names: string[];
            }
            class DocumentQueryDto<T> {
                constructor(document?: T);
                document: T;
            }
            class DocumentAnnotationsDto<T> {
                constructor(document?: T, deflection?: number, upAxis?: Base.upAxisConversionEnum);
                document: T;
                deflection?: number | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
            }
            class DocumentLabelQueryDto<T> {
                constructor(document?: T, label?: string);
                document: T;
                label: string;
            }
            class LoadStepToDocDto {
                constructor(stepData?: string | ArrayBuffer | Uint8Array | File | Blob);
                stepData: string | ArrayBuffer | Uint8Array | File | Blob;
            }
            class ExportDocumentToStepDto<T> {
                constructor(document?: T, fileName?: string, author?: string, organization?: string, compress?: boolean, tryDownload?: boolean);
                document: T;
                fileName?: string | undefined;
                author?: string | undefined;
                organization?: string | undefined;
                compress?: boolean | undefined;
                tryDownload?: boolean | undefined;
            }
            class ExportDocumentToGltfDto<T> {
                constructor(document?: T, meshDeflection?: number, meshAngle?: number, mergeFaces?: boolean, forceUVExport?: boolean, fileName?: string, tryDownload?: boolean);
                document: T;
                meshDeflection?: number | undefined;
                meshAngle?: number | undefined;
                internalVerticesMode?: boolean | undefined;
                controlSurfaceDeflection?: boolean | undefined;
                mergeFaces?: boolean | undefined;
                forceUVExport?: boolean | undefined;
                up?: upAxisEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                fileName?: string | undefined;
                tryDownload?: boolean | undefined;
            }
            class ExportDocumentToGltfWithDracoDto<T> extends ExportDocumentToGltfDto<T> {
                constructor(document?: T, meshDeflection?: number, meshAngle?: number, mergeFaces?: boolean, forceUVExport?: boolean, fileName?: string, tryDownload?: boolean);
                useDraco?: boolean | undefined;
                dracoCompressionLevel?: number | undefined;
                dracoQuantizePositionBits?: number | undefined;
                dracoQuantizeNormalBits?: number | undefined;
                dracoQuantizeTexcoordBits?: number | undefined;
                dracoQuantizeColorBits?: number | undefined;
                dracoQuantizeGenericBits?: number | undefined;
                dracoUnifiedQuantization?: boolean | undefined;
            }
            enum pmiShapeKindEnum {
                part = "part",
                face = "face",
                edge = "edge",
                vertex = "vertex"
            }
            enum pmiDimensionTypeEnum {
                linearDistance = "Location_LinearDistance",
                angle = "Location_Angular",
                diameter = "Size_Diameter",
                radius = "Size_Radius",
                curveLength = "Size_CurveLength"
            }
            enum pmiToleranceTypeEnum {
                flatness = "Flatness",
                circularity = "CircularityOrRoundness",
                cylindricity = "Cylindricity",
                profileOfSurface = "ProfileOfSurface",
                perpendicularity = "Perpendicularity",
                parallelism = "Parallelism",
                position = "Position"
            }
            enum pmiMaterialConditionEnum {
                none = "none",
                maximum = "maximum",
                least = "least"
            }
            class PmiShapeDto {
                constructor(part?: string, kind?: pmiShapeKindEnum, index?: number);
                part: string;
                kind?: pmiShapeKindEnum | undefined;
                index?: number | undefined;
            }
            class PmiPresentationDto {
                constructor(plane?: Base.Frame, textPoint?: Base.Point3, lines?: Base.Point3[][], fills?: Base.Point3[][], name?: string);
                plane?: Base.Frame | undefined;
                textPoint?: Base.Point3 | undefined;
                lines?: Base.Point3[][] | undefined;
                fills?: Base.Point3[][] | undefined;
                name?: string | undefined;
            }
            class PmiDimensionDto {
                constructor(type?: pmiDimensionTypeEnum, value?: number, shapeRefs?: PmiShapeDto[], otherShapeRefs?: PmiShapeDto[], upperTolerance?: number, lowerTolerance?: number, name?: string, start?: Base.Point3, end?: Base.Point3, normal?: Base.Vector3, direction?: Base.Vector3, offset?: number, textHeight?: number, decimalPlaces?: number, presentation?: PmiPresentationDto);
                type?: pmiDimensionTypeEnum | undefined;
                value: number;
                shapeRefs: PmiShapeDto[];
                otherShapeRefs?: PmiShapeDto[] | undefined;
                upperTolerance?: number | undefined;
                lowerTolerance?: number | undefined;
                name?: string | undefined;
                start?: Base.Point3 | undefined;
                end?: Base.Point3 | undefined;
                normal?: Base.Vector3 | undefined;
                direction?: Base.Vector3 | undefined;
                offset?: number | undefined;
                textHeight?: number | undefined;
                decimalPlaces?: number | undefined;
                presentation?: PmiPresentationDto | undefined;
            }
            class PmiDatumDto {
                constructor(letter?: string, shapeRefs?: PmiShapeDto[], name?: string, presentation?: PmiPresentationDto);
                letter?: string | undefined;
                shapeRefs: PmiShapeDto[];
                name?: string | undefined;
                presentation?: PmiPresentationDto | undefined;
            }
            class PmiToleranceDto {
                constructor(type?: pmiToleranceTypeEnum, value?: number, shapeRefs?: PmiShapeDto[], datumLetters?: string[], diameterZone?: boolean, material?: pmiMaterialConditionEnum, name?: string, presentation?: PmiPresentationDto);
                type?: pmiToleranceTypeEnum | undefined;
                value: number;
                shapeRefs: PmiShapeDto[];
                datumLetters?: string[] | undefined;
                diameterZone?: boolean | undefined;
                material?: pmiMaterialConditionEnum | undefined;
                name?: string | undefined;
                presentation?: PmiPresentationDto | undefined;
            }
            class AddDocumentPmiDto<T> {
                constructor(document?: T, dimensions?: PmiDimensionDto[], datums?: PmiDatumDto[], tolerances?: PmiToleranceDto[]);
                document: T;
                dimensions?: PmiDimensionDto[] | undefined;
                datums?: PmiDatumDto[] | undefined;
                tolerances?: PmiToleranceDto[] | undefined;
            }
            class RemoveDocumentPmiDto<T> {
                constructor(document?: T);
                document: T;
            }
            class CompoundShapesDto<T> {
                constructor(shapes?: T[]);
                shapes: T[];
            }
            class ThisckSolidSimpleDto<T> {
                constructor(shape?: T, offset?: number);
                shape: T;
                offset?: number | undefined;
            }
            class Offset3DWireDto<T> {
                constructor(shape?: T, offset?: number, direction?: Base.Vector3);
                shape: T;
                offset?: number | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class FaceFromWireDto<T> {
                constructor(shape?: T, planar?: boolean);
                shape: T;
                planar?: boolean | undefined;
            }
            class FaceFromWireOnFaceDto<T, U> {
                constructor(wire?: T, face?: U, inside?: boolean);
                wire: T;
                face: U;
                inside?: boolean | undefined;
            }
            class FacesFromWiresOnFaceDto<T, U> {
                constructor(wires?: T[], face?: U, inside?: boolean);
                wires: T[];
                face: U;
                inside?: boolean | undefined;
            }
            class FaceFromWiresDto<T> {
                constructor(shapes?: T[], planar?: boolean);
                shapes: T[];
                planar?: boolean | undefined;
            }
            class FacesFromWiresDto<T> {
                constructor(shapes?: T[], planar?: boolean);
                shapes: T[];
                planar?: boolean | undefined;
            }
            class FaceFromWiresOnFaceDto<T, U> {
                constructor(wires?: T[], face?: U, inside?: boolean);
                wires: T[];
                face: U;
                inside?: boolean | undefined;
            }
            class FaceBoundedByWiresOnFaceDto<T, U> {
                constructor(wires?: T[], face?: U);
                wires: T[];
                face: U;
            }
            class SewDto<T> {
                constructor(shapes?: T[], tolerance?: number);
                shapes: T[];
                tolerance?: number | undefined;
            }
            class Geom2dEllipseDto {
                constructor(center?: Base.Point2, direction?: Base.Vector2, radiusMinor?: number, radiusMajor?: number, sense?: boolean);
                center?: Base.Point2 | undefined;
                direction?: Base.Vector2 | undefined;
                radiusMinor?: number | undefined;
                radiusMajor?: number | undefined;
                sense?: boolean | undefined;
            }
            class Geom2dCircleDto {
                constructor(center?: Base.Point2, direction?: Base.Vector2, radius?: number, sense?: boolean);
                center?: Base.Point2 | undefined;
                direction?: Base.Vector2 | undefined;
                radius?: number | undefined;
                sense?: boolean | undefined;
            }
            class ChristmasTreeDto {
                constructor(height?: number, innerDist?: number, outerDist?: number, nrSkirts?: number, trunkHeight?: number, trunkWidth?: number, half?: boolean, rotation?: number, origin?: Base.Point3, direction?: Base.Vector3);
                height?: number | undefined;
                innerDist?: number | undefined;
                outerDist?: number | undefined;
                nrSkirts?: number | undefined;
                trunkHeight?: number | undefined;
                trunkWidth?: number | undefined;
                half?: boolean | undefined;
                rotation?: number | undefined;
                origin?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class StarDto {
                constructor(outerRadius?: number, innerRadius?: number, numRays?: number, center?: Base.Point3, direction?: Base.Vector3, offsetOuterEdges?: number, half?: boolean);
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                numRays?: number | undefined;
                outerRadius?: number | undefined;
                innerRadius?: number | undefined;
                offsetOuterEdges?: number | undefined;
                half?: boolean | undefined;
            }
            class ParallelogramDto {
                constructor(center?: Base.Point3, direction?: Base.Vector3, aroundCenter?: boolean, width?: number, height?: number, angle?: number);
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                aroundCenter?: boolean | undefined;
                width?: number | undefined;
                height?: number | undefined;
                angle?: number | undefined;
            }
            class Heart2DDto {
                constructor(center?: Base.Point3, direction?: Base.Vector3, rotation?: number, sizeApprox?: number);
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                rotation?: number | undefined;
                sizeApprox?: number | undefined;
            }
            class NGonWireDto {
                constructor(center?: Base.Point3, direction?: Base.Vector3, nrCorners?: number, radius?: number);
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                nrCorners?: number | undefined;
                radius?: number | undefined;
            }
            class EllipseDto {
                constructor(center?: Base.Point3, direction?: Base.Vector3, radiusMinor?: number, radiusMajor?: number);
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                radiusMinor?: number | undefined;
                radiusMajor?: number | undefined;
            }
            class HelixWireDto {
                constructor(radius?: number, pitch?: number, height?: number, center?: Base.Point3, direction?: Base.Vector3, clockwise?: boolean, tolerance?: number);
                radius?: number | undefined;
                pitch?: number | undefined;
                height?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                clockwise?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class HelixWireByTurnsDto {
                constructor(radius?: number, pitch?: number, numTurns?: number, center?: Base.Point3, direction?: Base.Vector3, clockwise?: boolean, tolerance?: number);
                radius?: number | undefined;
                pitch?: number | undefined;
                numTurns?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                clockwise?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class TaperedHelixWireDto {
                constructor(startRadius?: number, endRadius?: number, pitch?: number, height?: number, center?: Base.Point3, direction?: Base.Vector3, clockwise?: boolean, tolerance?: number);
                startRadius?: number | undefined;
                endRadius?: number | undefined;
                pitch?: number | undefined;
                height?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                clockwise?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class FlatSpiralWireDto {
                constructor(startRadius?: number, endRadius?: number, numTurns?: number, center?: Base.Point3, direction?: Base.Vector3, clockwise?: boolean, tolerance?: number);
                startRadius?: number | undefined;
                endRadius?: number | undefined;
                numTurns?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                clockwise?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class TextWiresDto {
                constructor(text?: string, xOffset?: number, yOffset?: number, height?: number, lineSpacing?: number, letterSpacing?: number, align?: Base.horizontalAlignEnum, extrudeOffset?: number, centerOnOrigin?: boolean);
                text?: string | undefined;
                xOffset?: number | undefined;
                yOffset?: number | undefined;
                height?: number | undefined;
                lineSpacing?: number | undefined;
                letterSpacing?: number | undefined;
                align?: Base.horizontalAlignEnum | undefined;
                extrudeOffset?: number | undefined;
                centerOnOrigin?: boolean | undefined;
            }
            class GeomCylindricalSurfaceDto {
                constructor(radius?: number, center?: Base.Point3, direction?: Base.Vector3);
                radius?: number | undefined;
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class Geom2dTrimmedCurveDto<T> {
                constructor(shape?: T, u1?: number, u2?: number, sense?: boolean, adjustPeriodic?: boolean);
                shape: T;
                u1?: number | undefined;
                u2?: number | undefined;
                sense?: boolean | undefined;
                adjustPeriodic?: boolean | undefined;
            }
            class Geom2dSegmentDto {
                constructor(start?: Base.Point2, end?: Base.Point2);
                start?: Base.Point2 | undefined;
                end?: Base.Point2 | undefined;
            }
            class SliceDto<T> {
                constructor(shape?: T, step?: number, direction?: Base.Vector3);
                shape: T;
                step?: number | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class SliceInStepPatternDto<T> {
                constructor(shape?: T, steps?: number[], direction?: Base.Vector3);
                shape: T;
                steps?: number[] | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class SimpleLinearLengthDimensionDto {
                constructor(start?: Base.Point3, end?: Base.Point3, direction?: Base.Vector3, offsetFromPoints?: number, crossingSize?: number, labelSuffix?: string, labelSize?: number, labelOffset?: number, labelRotation?: number, endType?: dimensionEndTypeEnum, arrowSize?: number, arrowAngle?: number, arrowsFlipped?: boolean, labelFlipHorizontal?: boolean, labelFlipVertical?: boolean, labelOverwrite?: string, removeTrailingZeros?: boolean);
                start: Base.Point3;
                end: Base.Point3;
                direction: Base.Vector3;
                offsetFromPoints?: number | undefined;
                crossingSize?: number | undefined;
                decimalPlaces?: number | undefined;
                labelSuffix?: string | undefined;
                labelSize?: number | undefined;
                labelOffset?: number | undefined;
                labelRotation?: number | undefined;
                endType?: dimensionEndTypeEnum | undefined;
                arrowSize?: number | undefined;
                arrowAngle?: number | undefined;
                arrowsFlipped?: boolean | undefined;
                labelFlipHorizontal?: boolean | undefined;
                labelFlipVertical?: boolean | undefined;
                labelOverwrite?: string | undefined;
                removeTrailingZeros?: boolean | undefined;
            }
            class SimpleAngularDimensionDto {
                constructor(direction1?: Base.Point3, direction2?: Base.Point3, center?: Base.Point3, radius?: number, offsetFromCenter?: number, extraSize?: number, radians?: boolean, labelSuffix?: string, labelSize?: number, labelOffset?: number, endType?: dimensionEndTypeEnum, arrowSize?: number, arrowAngle?: number, arrowsFlipped?: boolean, labelRotation?: number, labelFlipHorizontal?: boolean, labelFlipVertical?: boolean, labelOverwrite?: string, removeTrailingZeros?: boolean);
                direction1?: Base.Point3 | undefined;
                direction2?: Base.Point3 | undefined;
                center?: Base.Point3 | undefined;
                radius?: number | undefined;
                offsetFromCenter?: number | undefined;
                extraSize?: number | undefined;
                decimalPlaces?: number | undefined;
                labelSuffix?: string | undefined;
                labelSize?: number | undefined;
                labelOffset?: number | undefined;
                radians?: boolean | undefined;
                endType?: dimensionEndTypeEnum | undefined;
                arrowSize?: number | undefined;
                arrowAngle?: number | undefined;
                arrowsFlipped?: boolean | undefined;
                labelRotation?: number | undefined;
                labelFlipHorizontal?: boolean | undefined;
                labelFlipVertical?: boolean | undefined;
                labelOverwrite?: string | undefined;
                removeTrailingZeros?: boolean | undefined;
            }
            class PinWithLabelDto {
                constructor(startPoint?: Base.Point3, endPoint?: Base.Point3, direction?: Base.Vector3, offsetFromStart?: number, label?: string, labelOffset?: number, labelSize?: number, endType?: dimensionEndTypeEnum, arrowSize?: number, arrowAngle?: number, arrowsFlipped?: boolean, labelRotation?: number, labelFlipHorizontal?: boolean, labelFlipVertical?: boolean);
                startPoint?: Base.Point3 | undefined;
                endPoint?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                offsetFromStart?: number | undefined;
                label?: string | undefined;
                labelOffset?: number | undefined;
                labelSize?: number | undefined;
                endType?: dimensionEndTypeEnum | undefined;
                arrowSize?: number | undefined;
                arrowAngle?: number | undefined;
                arrowsFlipped?: boolean | undefined;
                labelRotation?: number | undefined;
                labelFlipHorizontal?: boolean | undefined;
                labelFlipVertical?: boolean | undefined;
            }
            class StarSolidDto extends StarDto {
                constructor(outerRadius?: number, innerRadius?: number, numRays?: number, center?: Base.Point3, direction?: Base.Vector3, offsetOuterEdges?: number, half?: boolean, extrusionLengthFront?: number, extrusionLengthBack?: number);
                extrusionLengthFront?: number | undefined;
                extrusionLengthBack?: number | undefined;
            }
            class NGonSolidDto extends NGonWireDto {
                constructor(center?: Base.Point3, direction?: Base.Vector3, nrCorners?: number, radius?: number, extrusionLengthFront?: number, extrusionLengthBack?: number);
                extrusionLengthFront?: number | undefined;
                extrusionLengthBack?: number | undefined;
            }
            class ParallelogramSolidDto extends ParallelogramDto {
                constructor(center?: Base.Point3, direction?: Base.Vector3, aroundCenter?: boolean, width?: number, height?: number, angle?: number, extrusionLengthFront?: number, extrusionLengthBack?: number);
                extrusionLengthFront?: number | undefined;
                extrusionLengthBack?: number | undefined;
            }
            class HeartSolidDto extends Heart2DDto {
                constructor(center?: Base.Point3, direction?: Base.Vector3, rotation?: number, sizeApprox?: number, extrusionLengthFront?: number, extrusionLengthBack?: number);
                extrusionLengthFront?: number | undefined;
                extrusionLengthBack?: number | undefined;
            }
            class ChristmasTreeSolidDto extends ChristmasTreeDto {
                constructor(height?: number, innerDist?: number, outerDist?: number, nrSkirts?: number, trunkHeight?: number, trunkWidth?: number, half?: boolean, rotation?: number, origin?: Base.Point3, direction?: Base.Vector3, extrusionLengthFront?: number, extrusionLengthBack?: number);
                extrusionLengthFront?: number | undefined;
                extrusionLengthBack?: number | undefined;
            }
            class LPolygonSolidDto extends LPolygonDto {
                constructor(widthFirst?: number, lengthFirst?: number, widthSecond?: number, lengthSecond?: number, align?: directionEnum, rotation?: number, center?: Base.Point3, direction?: Base.Vector3, extrusionLengthFront?: number, extrusionLengthBack?: number);
                extrusionLengthFront?: number | undefined;
                extrusionLengthBack?: number | undefined;
            }
            class PathLineSegment {
                constructor(to?: Base.Point2);
                type: "line";
                to: Base.Point2;
            }
            class PathQuadraticSegment {
                constructor(c?: Base.Point2, to?: Base.Point2);
                type: "quadratic";
                c: Base.Point2;
                to: Base.Point2;
            }
            class PathCubicSegment {
                constructor(c1?: Base.Point2, c2?: Base.Point2, to?: Base.Point2);
                type: "cubic";
                c1: Base.Point2;
                c2: Base.Point2;
                to: Base.Point2;
            }
            class PathArcSegment {
                constructor(to?: Base.Point2, center?: Base.Point2, rx?: number, ry?: number, xAxisRotation?: number, startAngle?: number, deltaAngle?: number);
                type: "arc";
                to: Base.Point2;
                center: Base.Point2;
                rx?: number | undefined;
                ry?: number | undefined;
                xAxisRotation?: number | undefined;
                startAngle?: number | undefined;
                deltaAngle?: number | undefined;
            }
            type PathSegment = PathLineSegment | PathQuadraticSegment | PathCubicSegment | PathArcSegment;
            class PathSubpath {
                constructor(start?: Base.Point2, segments?: PathSegment[], closed?: boolean);
                start: Base.Point2;
                segments: PathSegment[];
                closed?: boolean | undefined;
            }
            enum svgFaceStrategyEnum {
                none = "none",
                auto = "auto",
                nonzero = "nonzero",
                evenOdd = "evenOdd",
                perSubpath = "perSubpath"
            }
            class PathPlacementDto {
                constructor(scale?: number, flipY?: boolean, origin?: Base.Point3);
                scale?: number | undefined;
                flipY?: boolean | undefined;
                origin?: Base.Point3 | undefined;
            }
            class ShapeFromPathDto {
                constructor(subpaths?: PathSubpath[], makeFaces?: boolean, joinSegments?: boolean, tolerance?: number, scale?: number, flipY?: boolean, origin?: Base.Point3);
                subpaths: PathSubpath[];
                makeFaces?: boolean | undefined;
                joinSegments?: boolean | undefined;
                tolerance?: number | undefined;
                scale?: number | undefined;
                flipY?: boolean | undefined;
                origin?: Base.Point3 | undefined;
            }
            class LoadSVGDto {
                constructor(svg?: string, faceStrategy?: svgFaceStrategyEnum, makeRibbons?: boolean, includeInvisible?: boolean, joinSegments?: boolean, tolerance?: number, scale?: number, flipY?: boolean, alignment?: Base.basicAlignmentEnum, direction?: Base.Vector3, center?: Base.Point3, unit?: Base.unitOfLengthEnum, keepOrigin?: boolean);
                svg?: string | undefined;
                faceStrategy?: svgFaceStrategyEnum | undefined;
                makeRibbons?: boolean | undefined;
                includeInvisible?: boolean | undefined;
                joinSegments?: boolean | undefined;
                tolerance?: number | undefined;
                scale?: number | undefined;
                flipY?: boolean | undefined;
                alignment?: Base.basicAlignmentEnum | undefined;
                direction?: Base.Vector3 | undefined;
                center?: Base.Point3 | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                keepOrigin?: boolean | undefined;
            }
            class SVGShape<T> {
                shape: T;
                isFace: boolean;
                elementType: string;
                closed: boolean;
                fill?: string | undefined;
                stroke?: string | undefined;
                strokeWidth?: number | undefined;
                opacity?: number | undefined;
                id?: string | undefined;
                className?: string | undefined;
            }
            class SVGResult<T> {
                shapes: SVGShape<T>[];
                viewBox?: [
                    number,
                    number,
                    number,
                    number
                ] | undefined;
                documentWidth?: number | undefined;
                documentHeight?: number | undefined;
                millimetresPerUserUnit?: number | undefined;
                warnings: string[];
            }
            enum strokeCapEnum {
                flat = "flat",
                round = "round",
                square = "square"
            }
            class SketchLineDto {
                constructor(to?: Base.Point2, relative?: boolean, id?: string);
                to?: Base.Point2 | undefined;
                relative?: boolean | undefined;
                id?: string | undefined;
            }
            class SketchHLineDto {
                constructor(length?: number, id?: string);
                length?: number | undefined;
                id?: string | undefined;
            }
            class SketchVLineDto {
                constructor(length?: number, id?: string);
                length?: number | undefined;
                id?: string | undefined;
            }
            class SketchPolarLineDto {
                constructor(length?: number, angle?: number, id?: string);
                length?: number | undefined;
                angle?: number | undefined;
                id?: string | undefined;
            }
            class SketchTangentLineDto {
                constructor(length?: number, id?: string);
                length?: number | undefined;
                id?: string | undefined;
            }
            class SketchThreePointArcDto {
                constructor(through?: Base.Point2, to?: Base.Point2, relative?: boolean, id?: string);
                through?: Base.Point2 | undefined;
                to?: Base.Point2 | undefined;
                relative?: boolean | undefined;
                id?: string | undefined;
            }
            class SketchTangentArcDto {
                constructor(to?: Base.Point2, relative?: boolean, id?: string);
                to?: Base.Point2 | undefined;
                relative?: boolean | undefined;
                id?: string | undefined;
            }
            class SketchSagittaArcDto {
                constructor(to?: Base.Point2, sagitta?: number, relative?: boolean, id?: string);
                to?: Base.Point2 | undefined;
                sagitta?: number | undefined;
                relative?: boolean | undefined;
                id?: string | undefined;
            }
            class SketchBulgeArcDto {
                constructor(to?: Base.Point2, bulge?: number, relative?: boolean, id?: string);
                to?: Base.Point2 | undefined;
                bulge?: number | undefined;
                relative?: boolean | undefined;
                id?: string | undefined;
            }
            class SketchQuadraticDto {
                constructor(control?: Base.Point2, to?: Base.Point2, relative?: boolean, id?: string);
                control?: Base.Point2 | undefined;
                to?: Base.Point2 | undefined;
                relative?: boolean | undefined;
                id?: string | undefined;
            }
            class SketchCubicDto {
                constructor(control1?: Base.Point2, control2?: Base.Point2, to?: Base.Point2, relative?: boolean, id?: string);
                control1?: Base.Point2 | undefined;
                control2?: Base.Point2 | undefined;
                to?: Base.Point2 | undefined;
                relative?: boolean | undefined;
                id?: string | undefined;
            }
            class SketchCloseDto {
                constructor(id?: string);
                id?: string | undefined;
            }
            class SketchFilletCornerDto {
                constructor(radius?: number, id?: string);
                radius?: number | undefined;
                id?: string | undefined;
            }
            class SketchChamferCornerDto {
                constructor(distance?: number, id?: string);
                distance?: number | undefined;
                id?: string | undefined;
            }
            class SketchPenDto {
                constructor(commands?: Models.OCCT.SketchCommand[], start?: Base.Point2, frame?: Base.Frame, makeFace?: boolean);
                commands: Models.OCCT.SketchCommand[];
                start?: Base.Point2 | undefined;
                frame?: Base.Frame | undefined;
                makeFace?: boolean | undefined;
            }
            class SketchStrokeDto<T> {
                constructor(shape?: T, width?: number, cap?: strokeCapEnum, join?: joinTypeEnum, frame?: Base.Frame, makeFace?: boolean);
                shape: T;
                width?: number | undefined;
                cap?: strokeCapEnum | undefined;
                join?: joinTypeEnum | undefined;
                frame?: Base.Frame | undefined;
                makeFace?: boolean | undefined;
            }
            class SketchHullDto<T> {
                constructor(shapes?: T[], frame?: Base.Frame, makeFace?: boolean);
                shapes: T[];
                frame?: Base.Frame | undefined;
                makeFace?: boolean | undefined;
            }
            class SelectFacesOfTypeDto<T> {
                constructor(shape?: T, type?: surfaceTypeEnum, indexes?: number[]);
                shape: T;
                type?: surfaceTypeEnum | undefined;
                indexes?: number[] | undefined;
            }
            class SelectEdgesOfTypeDto<T> {
                constructor(shape?: T, type?: curveTypeEnum, indexes?: number[]);
                shape: T;
                type?: curveTypeEnum | undefined;
                indexes?: number[] | undefined;
            }
            class SelectByDirectionDto<T> {
                constructor(shape?: T, direction?: Base.Vector3, angle?: number, indexes?: number[]);
                shape: T;
                direction?: Base.Vector3 | undefined;
                angle?: number | undefined;
                indexes?: number[] | undefined;
            }
            class SelectExtremeDto<T> {
                constructor(shape?: T, direction?: Base.Vector3, tolerance?: number, indexes?: number[]);
                shape: T;
                direction?: Base.Vector3 | undefined;
                tolerance?: number | undefined;
                indexes?: number[] | undefined;
            }
            class SelectInBoxDto<T> {
                constructor(shape?: T, corner?: Base.Point3, oppositeCorner?: Base.Point3, indexes?: number[]);
                shape: T;
                corner?: Base.Point3 | undefined;
                oppositeCorner?: Base.Point3 | undefined;
                indexes?: number[] | undefined;
            }
            class SelectInSphereDto<T> {
                constructor(shape?: T, center?: Base.Point3, radius?: number, indexes?: number[]);
                shape: T;
                center?: Base.Point3 | undefined;
                radius?: number | undefined;
                indexes?: number[] | undefined;
            }
            class SelectNearestDto<T> {
                constructor(shape?: T, point?: Base.Point3, count?: number, indexes?: number[]);
                shape: T;
                point?: Base.Point3 | undefined;
                count?: number | undefined;
                indexes?: number[] | undefined;
            }
            class SelectOnPlaneDto<T> {
                constructor(shape?: T, origin?: Base.Point3, normal?: Base.Vector3, tolerance?: number, indexes?: number[]);
                shape: T;
                origin?: Base.Point3 | undefined;
                normal?: Base.Vector3 | undefined;
                tolerance?: number | undefined;
                indexes?: number[] | undefined;
            }
            class SelectInRangeDto<T> {
                constructor(shape?: T, min?: number, max?: number, indexes?: number[]);
                shape: T;
                min?: number | undefined;
                max?: number | undefined;
                indexes?: number[] | undefined;
            }
            class SelectFromIndexesDto<T> {
                constructor(shape?: T, indexes?: number[]);
                shape: T;
                indexes: number[];
            }
            class SelectBetweenDto<T> {
                constructor(shape?: T, indexes?: number[], otherIndexes?: number[]);
                shape: T;
                indexes: number[];
                otherIndexes: number[];
            }
            class SelectTangentChainDto<T> {
                constructor(shape?: T, indexes?: number[], angle?: number);
                shape: T;
                indexes: number[];
                angle?: number | undefined;
            }
            class SelectConvexityDto<T> {
                constructor(shape?: T, tangentAngle?: number, indexes?: number[]);
                shape: T;
                tangentAngle?: number | undefined;
                indexes?: number[] | undefined;
            }
            class SelectSortAlongDto<T> {
                constructor(shape?: T, direction?: Base.Vector3, indexes?: number[]);
                shape: T;
                direction?: Base.Vector3 | undefined;
                indexes?: number[] | undefined;
            }
            class SelectGroupAlongDto<T> {
                constructor(shape?: T, direction?: Base.Vector3, tolerance?: number, indexes?: number[]);
                shape: T;
                direction?: Base.Vector3 | undefined;
                tolerance?: number | undefined;
                indexes?: number[] | undefined;
            }
            class FrameNearestPointDto<T> {
                constructor(shape?: T, point?: Base.Point3);
                shape: T;
                point?: Base.Point3 | undefined;
            }
            class FramesNearestPointsDto<T> {
                constructor(shape?: T, points?: Base.Point3[]);
                shape: T;
                points: Base.Point3[];
            }
            abstract class FrameOnCurveSharedDto {
                kind?: curveFrameEnum | undefined;
                up?: Base.Vector3 | undefined;
            }
            class FrameOnCurveAtParamDto<T> extends FrameOnCurveSharedDto {
                constructor(shape?: T, param?: number, kind?: curveFrameEnum, up?: Base.Vector3);
                shape: T;
                param?: number | undefined;
            }
            class FrameOnCurveAtLengthDto<T> extends FrameOnCurveSharedDto {
                constructor(shape?: T, length?: number, kind?: curveFrameEnum, up?: Base.Vector3);
                shape: T;
                length?: number | undefined;
            }
            class FramesOnCurveAtParamsDto<T> extends FrameOnCurveSharedDto {
                constructor(shape?: T, params?: number[], kind?: curveFrameEnum, up?: Base.Vector3);
                shape: T;
                params: number[];
            }
            class FramesOnCurveAtLengthsDto<T> extends FrameOnCurveSharedDto {
                constructor(shape?: T, lengths?: number[], kind?: curveFrameEnum, up?: Base.Vector3);
                shape: T;
                lengths: number[];
            }
            class FramesAlongWireDto<T> extends FrameOnCurveSharedDto {
                constructor(shape?: T, count?: number, kind?: curveFrameEnum, up?: Base.Vector3, skipEndOnClosed?: boolean);
                shape: T;
                count?: number | undefined;
                skipEndOnClosed?: boolean | undefined;
            }
            class OrientDto<T> {
                constructor(shape?: T, to?: Base.Frame, from?: Base.Frame);
                shape: T;
                to: Base.Frame;
                from?: Base.Frame | undefined;
            }
            class PlaceOnFramesDto<T> {
                constructor(shape?: T, frames?: Base.Frame[], from?: Base.Frame);
                shape: T;
                frames: Base.Frame[];
                from?: Base.Frame | undefined;
            }
            class PlaceByMatricesDto<T> {
                constructor(shape?: T, matrices?: Base.TransformMatrixes[]);
                shape: T;
                matrices: Base.TransformMatrixes[];
            }
            class DataOnGeometryAtParamsDto<T> {
                constructor(shape?: T, params?: number[]);
                shape: T;
                params: number[];
            }
            class CurvatureCombDto<T> {
                constructor(shape?: T, samples?: number, scale?: number);
                shape: T;
                samples?: number | undefined;
                scale?: number | undefined;
            }
            class CurveKinksDto<T> {
                constructor(shape?: T, angle?: number);
                shape: T;
                angle?: number | undefined;
            }
            class CurveExtremesAlongDto<T> {
                constructor(shape?: T, direction?: Base.Vector3);
                shape: T;
                direction?: Base.Vector3 | undefined;
            }
            class IntersectCurvesDto<T> {
                constructor(shapeA?: T, shapeB?: T, tolerance?: number);
                shapeA: T;
                shapeB: T;
                tolerance?: number | undefined;
            }
            class IntersectCurveWithFaceDto<T, U> {
                constructor(shape?: T, face?: U, tolerance?: number);
                shape: T;
                face: U;
                tolerance?: number | undefined;
            }
            class ExtendEdgeDto<T> {
                constructor(shape?: T, atStart?: number, atEnd?: number);
                shape: T;
                atStart?: number | undefined;
                atEnd?: number | undefined;
            }
            class BlendBetweenEdgesDto<T> {
                constructor(from?: T, to?: T, matchCurvature?: boolean, bulge?: number);
                from: T;
                to: T;
                matchCurvature?: boolean | undefined;
                bulge?: number | undefined;
            }
            class CirclesTangentToThreeDto<T> {
                constructor(shapes?: T[], frame?: Base.Frame, tolerance?: number, onArgumentsOnly?: boolean);
                shapes: T[];
                frame: Base.Frame;
                tolerance?: number | undefined;
                onArgumentsOnly?: boolean | undefined;
            }
            class CirclesTangentToTwoWithRadiusDto<T> {
                constructor(shapes?: T[], frame?: Base.Frame, radius?: number, tolerance?: number, onArgumentsOnly?: boolean);
                shapes: T[];
                frame: Base.Frame;
                radius?: number | undefined;
                tolerance?: number | undefined;
                onArgumentsOnly?: boolean | undefined;
            }
            class CirclesTangentToTwoCenteredOnDto<T> {
                constructor(shapes?: T[], centerOn?: T, frame?: Base.Frame, tolerance?: number, onArgumentsOnly?: boolean);
                shapes: T[];
                centerOn: T;
                frame: Base.Frame;
                tolerance?: number | undefined;
                onArgumentsOnly?: boolean | undefined;
            }
            class LinesTangentToTwoDto<T> {
                constructor(shapes?: T[], frame?: Base.Frame, angularTolerance?: number, onArgumentsOnly?: boolean);
                shapes: T[];
                frame: Base.Frame;
                angularTolerance?: number | undefined;
                onArgumentsOnly?: boolean | undefined;
            }
            class LinesTangentAtAngleDto<T> {
                constructor(shape?: T, reference?: T, frame?: Base.Frame, angle?: number, angularTolerance?: number, onArgumentsOnly?: boolean);
                shape: T;
                reference: T;
                frame: Base.Frame;
                angle?: number | undefined;
                angularTolerance?: number | undefined;
                onArgumentsOnly?: boolean | undefined;
            }
            class OffsetOpenDto<T, U> {
                constructor(shape?: T, face?: U, distance?: number, joinType?: joinTypeEnum);
                shape: T;
                face?: U | undefined;
                distance?: number | undefined;
                joinType?: joinTypeEnum | undefined;
            }
            class ProjectNormalDto<T, U> {
                constructor(wires?: T[], shape?: U, tolerance?: number, maxDistance?: number);
                wires: T[];
                shape: U;
                tolerance?: number | undefined;
                maxDistance?: number | undefined;
            }
            class ProjectConicalDto<T, U> {
                constructor(wire?: T, shape?: U, from?: Base.Point3);
                wire: T;
                shape: U;
                from?: Base.Point3 | undefined;
            }
            class WrapWiresOnFaceDto<T, U> {
                constructor(wires?: T[], face?: U, tolerance?: number);
                wires: T[];
                face: U;
                tolerance?: number | undefined;
            }
            class TwoShapesDto<T> {
                constructor(shapeA?: T, shapeB?: T);
                shapeA: T;
                shapeB: T;
            }
            class FaceFromPointGridDto {
                constructor(points?: Base.Point3[][], interpolate?: boolean, periodic?: boolean, degreeMin?: number, degreeMax?: number, tolerance?: number);
                points: Base.Point3[][];
                interpolate?: boolean | undefined;
                periodic?: boolean | undefined;
                degreeMin?: number | undefined;
                degreeMax?: number | undefined;
                tolerance?: number | undefined;
            }
            class BoundaryPatchDto<T> {
                constructor(edges?: T[], style?: fillingStyleEnum);
                edges: T[];
                style?: fillingStyleEnum | undefined;
            }
            class FillPatchDto<T, U> {
                constructor(edges?: T[], continuities?: continuityEnum[], supports?: (U | undefined)[], points?: Base.Point3[], degree?: number, pointsOnCurves?: number, iterations?: number, tolerance?: number);
                edges: T[];
                continuities?: continuityEnum[] | undefined;
                supports?: (U | undefined)[] | undefined;
                points?: Base.Point3[] | undefined;
                degree?: number | undefined;
                pointsOnCurves?: number | undefined;
                iterations?: number | undefined;
                tolerance?: number | undefined;
            }
            class UnrollFaceDto<T> {
                constructor(shape?: T, tolerance?: number);
                shape: T;
                tolerance?: number | undefined;
            }
            class BoundingBoxInFrameDto<T> {
                constructor(shape?: T, frame?: Base.Frame);
                shape: T;
                frame: Base.Frame;
            }
            class DihedralAngleDto<T> {
                constructor(shape?: T, index?: number, param?: number);
                shape: T;
                index?: number | undefined;
                param?: number | undefined;
            }
            class MinCurvatureRadiusDto<T> {
                constructor(shape?: T, samples?: number, concaveOnly?: boolean);
                shape: T;
                samples?: number | undefined;
                concaveOnly?: boolean | undefined;
            }
            class ClashesBetweenShapesDto<T> {
                constructor(shapes?: T[], clearance?: number, prefilter?: boolean);
                shapes: T[];
                clearance?: number | undefined;
                prefilter?: boolean | undefined;
            }
            class FacesWithinDto<T> {
                constructor(shapeA?: T, shapeB?: T, clearance?: number, precision?: number);
                shapeA: T;
                shapeB: T;
                clearance?: number | undefined;
                precision?: number | undefined;
            }
            class SelfIntersectionsDto<T> {
                constructor(shape?: T, precision?: number);
                shape: T;
                precision?: number | undefined;
            }
            class SectionWiresDto<T> {
                constructor(shapeA?: T, shapeB?: T, tolerance?: number);
                shapeA: T;
                shapeB: T;
                tolerance?: number | undefined;
            }
            class SliceByFramesDto<T> {
                constructor(shape?: T, frames?: Base.Frame[], makeFaces?: boolean, tolerance?: number);
                shape: T;
                frames: Base.Frame[];
                makeFaces?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class SplitByFrameDto<T> {
                constructor(shape?: T, frame?: Base.Frame);
                shape: T;
                frame: Base.Frame;
            }
            class SectionByFramesDto<T> {
                constructor(shapes?: T[], frames?: Base.Frame[], makeFaces?: boolean, tolerance?: number);
                shapes: T[];
                frames: Base.Frame[];
                makeFaces?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class CutByFramesDto<T> {
                constructor(shapes?: T[], frames?: Base.Frame[], keep?: sectionKeepEnum);
                shapes: T[];
                frames: Base.Frame[];
                keep?: sectionKeepEnum | undefined;
            }
            class HatchedSectionByFrameDto<T> {
                constructor(shapes?: T[], frame?: Base.Frame, pattern?: IO.hatchPatternEnum, angle?: number, spacing?: number, neighbourAngles?: boolean, curveTolerance?: number, tolerance?: number);
                shapes: T[];
                frame: Base.Frame;
                pattern?: IO.hatchPatternEnum | undefined;
                angle?: number | undefined;
                spacing?: number | undefined;
                neighbourAngles?: boolean | undefined;
                curveTolerance?: number | undefined;
                tolerance?: number | undefined;
            }
            class SplitFaceByWiresDto<T, U> {
                constructor(shape?: T, wires?: U[]);
                shape: T;
                wires: U[];
            }
            class HiddenLinesDto<T> {
                constructor(shape?: T, frame?: Base.Frame, exact?: boolean, smoothEdges?: boolean, hiddenEdges?: boolean, focus?: number, precision?: number, tidy?: boolean);
                shape: T;
                frame: Base.Frame;
                exact?: boolean | undefined;
                smoothEdges?: boolean | undefined;
                hiddenEdges?: boolean | undefined;
                focus?: number | undefined;
                precision?: number | undefined;
                tidy?: boolean | undefined;
            }
            class HolesDto<T> {
                constructor(shape?: T, frames?: Base.Frame[], diameter?: number, depth?: number, tipAngle?: number);
                shape: T;
                frames: Base.Frame[];
                diameter?: number | undefined;
                depth?: number | undefined;
                tipAngle?: number | undefined;
            }
            class CounterboredHolesDto<T> extends HolesDto<T> {
                constructor(shape?: T, frames?: Base.Frame[], diameter?: number, depth?: number, tipAngle?: number, counterboreDiameter?: number, counterboreDepth?: number);
                counterboreDiameter?: number | undefined;
                counterboreDepth?: number | undefined;
            }
            class CountersunkHolesDto<T> extends HolesDto<T> {
                constructor(shape?: T, frames?: Base.Frame[], diameter?: number, depth?: number, tipAngle?: number, countersinkDiameter?: number, countersinkAngle?: number);
                countersinkDiameter?: number | undefined;
                countersinkAngle?: number | undefined;
            }
            class RemoveFacesDto<T> {
                constructor(shape?: T, indexes?: number[]);
                shape: T;
                indexes: number[];
            }
            class PushPullFacesDto<T> {
                constructor(shape?: T, indexes?: number[], distance?: number, distances?: number[]);
                shape: T;
                indexes: number[];
                distance?: number | undefined;
                distances?: number[] | undefined;
            }
            class PrismFeatureDto<T, U> {
                constructor(shape?: T, profile?: U, sketchFaceIndex?: number, direction?: Base.Vector3, extent?: featureExtentEnum, length?: number, untilFaceIndex?: number);
                shape: T;
                profile: U;
                sketchFaceIndex?: number | undefined;
                direction?: Base.Vector3 | undefined;
                extent?: featureExtentEnum | undefined;
                length?: number | undefined;
                untilFaceIndex?: number | undefined;
            }
            class TaperedPrismFeatureDto<T, U> {
                constructor(shape?: T, profile?: U, sketchFaceIndex?: number, angle?: number, extent?: featureExtentEnum, length?: number, untilFaceIndex?: number);
                shape: T;
                profile: U;
                sketchFaceIndex?: number | undefined;
                angle?: number | undefined;
                extent?: featureExtentEnum | undefined;
                length?: number | undefined;
                untilFaceIndex?: number | undefined;
            }
            class RevolvedFeatureDto<T, U> {
                constructor(shape?: T, profile?: U, sketchFaceIndex?: number, axisOrigin?: Base.Point3, axisDirection?: Base.Vector3, angle?: number);
                shape: T;
                profile: U;
                sketchFaceIndex?: number | undefined;
                axisOrigin?: Base.Point3 | undefined;
                axisDirection?: Base.Vector3 | undefined;
                angle?: number | undefined;
            }
            class RibFeatureDto<T, U> {
                constructor(shape?: T, wire?: U, frame?: Base.Frame, thickness?: number, otherSideThickness?: number);
                shape: T;
                wire: U;
                frame: Base.Frame;
                thickness?: number | undefined;
                otherSideThickness?: number | undefined;
            }
            class SweepEvolvedDto<T, U> {
                constructor(spine?: T, profile?: U, makeSolid?: boolean);
                spine: T;
                profile: U;
                makeSolid?: boolean | undefined;
            }
            class PipeWithScalingDto<T, U> {
                constructor(spine?: T, profile?: U, params?: number[], scales?: number[], makeSolid?: boolean);
                spine: T;
                profile: U;
                params?: number[] | undefined;
                scales?: number[] | undefined;
                makeSolid?: boolean | undefined;
            }
            class SewWithReportDto<T> {
                constructor(shapes?: T[], tolerance?: number, nonManifold?: boolean);
                shapes: T[];
                tolerance?: number | undefined;
                nonManifold?: boolean | undefined;
            }
            class LoadStlDto {
                constructor(stlData?: string | ArrayBuffer | Uint8Array | File | Blob, asFaces?: boolean, adjustZtoY?: boolean, upAxis?: Base.upAxisConversionEnum);
                stlData: string | ArrayBuffer | Uint8Array | File | Blob;
                asFaces?: boolean | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustZtoY?: boolean | undefined;
            }
            class LoadBrepDto {
                constructor(brepData?: string | File | Blob);
                brepData: string | File | Blob;
            }
            class SaveBrepDto<T> {
                constructor(shape?: T, fileName?: string, tryDownload?: boolean, withTriangulation?: boolean);
                shape: T;
                fileName?: string | undefined;
                tryDownload?: boolean | undefined;
                withTriangulation?: boolean | undefined;
            }
            class SaveBrepBinaryDto<T> {
                constructor(shape?: T, fileName?: string, tryDownload?: boolean, withTriangulation?: boolean);
                shape: T;
                fileName?: string | undefined;
                tryDownload?: boolean | undefined;
                withTriangulation?: boolean | undefined;
            }
            class LoadBrepBinaryDto {
                constructor(brepData?: ArrayBuffer | Uint8Array | File | Blob);
                brepData: ArrayBuffer | Uint8Array | File | Blob;
            }
            class LoadDxfDto {
                constructor(dxf?: string | File | Blob, makeFaces?: boolean, joinTolerance?: number, includeHiddenLayers?: boolean, unit?: Base.unitOfLengthEnum);
                dxf: string | File | Blob;
                makeFaces?: boolean | undefined;
                joinTolerance?: number | undefined;
                includeHiddenLayers?: boolean | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class DxfShapePart<T> {
                layer: string;
                color: string;
                lineType: IO.lineTypeEnum;
                shape: T;
            }
            class DxfShapesResult<T> {
                parts: DxfShapePart<T>[];
                unit?: Base.unitOfLengthEnum | undefined;
                version: string;
                warnings: string[];
            }
            class SaveObjDto<T> {
                constructor(shape?: T, fileName?: string, precision?: number, adjustYtoZ?: boolean, tryDownload?: boolean, upAxis?: Base.upAxisConversionEnum);
                shape: T;
                fileName?: string | undefined;
                precision?: number | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustYtoZ?: boolean | undefined;
                tryDownload?: boolean | undefined;
            }
            class SavePlyDto<T> {
                constructor(shape?: T, fileName?: string, precision?: number, adjustYtoZ?: boolean, tryDownload?: boolean, upAxis?: Base.upAxisConversionEnum);
                shape: T;
                fileName?: string | undefined;
                precision?: number | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustYtoZ?: boolean | undefined;
                tryDownload?: boolean | undefined;
            }
            class SaveSvgDto<T> {
                constructor(shape?: T, frame?: Base.Frame, drawHidden?: boolean, precision?: number, fileName?: string, tryDownload?: boolean, unit?: Base.unitOfLengthEnum);
                shape: T;
                frame: Base.Frame;
                drawHidden?: boolean | undefined;
                precision?: number | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                fileName?: string | undefined;
                tryDownload?: boolean | undefined;
            }
            class SaveDxfDto<T> {
                constructor(shape?: T, frame?: Base.Frame, drawHidden?: boolean, precision?: number, fileName?: string, tryDownload?: boolean, unit?: Base.unitOfLengthEnum, acadVersion?: dxfAcadVersionEnum);
                shape: T;
                frame: Base.Frame;
                drawHidden?: boolean | undefined;
                precision?: number | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                acadVersion?: dxfAcadVersionEnum | undefined;
                fileName?: string | undefined;
                tryDownload?: boolean | undefined;
            }
            class LoadGltfToDocDto {
                constructor(gltfData?: string | ArrayBuffer | Uint8Array | File | Blob);
                gltfData: string | ArrayBuffer | Uint8Array | File | Blob;
            }
            class LoadObjToDocDto {
                constructor(objData?: string | ArrayBuffer | Uint8Array | File | Blob);
                objData: string | ArrayBuffer | Uint8Array | File | Blob;
            }
            class ExportDocumentToObjDto<T> {
                constructor(document?: T, meshDeflection?: number, fileName?: string, tryDownload?: boolean);
                document: T;
                meshDeflection?: number | undefined;
                fileName?: string | undefined;
                tryDownload?: boolean | undefined;
            }
            class ExportDocumentToPlyDto<T> {
                constructor(document?: T, meshDeflection?: number, fileName?: string, tryDownload?: boolean);
                document: T;
                meshDeflection?: number | undefined;
                fileName?: string | undefined;
                tryDownload?: boolean | undefined;
            }
            class DesignDocumentDto {
                constructor(document?: Models.OCCT.DesignDocument, documents?: Models.OCCT.DesignDocument[]);
                document: Models.OCCT.DesignDocument;
                documents?: Models.OCCT.DesignDocument[] | undefined;
            }
            class DesignBuildDto<T> {
                constructor(document?: Models.OCCT.DesignDocument, configuration?: string, parameters?: Record<string, number | string | boolean>, assets?: Record<string, string | Uint8Array | ArrayBuffer>, documents?: Models.OCCT.DesignDocument[], rebind?: designRebindEnum, outcomes?: Models.OCCT.DesignSuppliedOutcome<T>[], sketches?: boolean);
                document: Models.OCCT.DesignDocument;
                configuration?: string | undefined;
                parameters?: Record<string, number | string | boolean> | undefined;
                assets?: Record<string, string | Uint8Array | ArrayBuffer> | undefined;
                documents?: Models.OCCT.DesignDocument[] | undefined;
                rebind?: designRebindEnum | undefined;
                outcomes?: Models.OCCT.DesignSuppliedOutcome<T>[] | undefined;
                sketches?: boolean | undefined;
            }
            class DesignProbeFilletDto {
                constructor(document?: Models.OCCT.DesignDocument, feature?: string, configuration?: string, parameters?: Record<string, number | string | boolean>, assets?: Record<string, string | Uint8Array | ArrayBuffer>, maxAttempts?: number);
                document: Models.OCCT.DesignDocument;
                feature: string;
                configuration?: string | undefined;
                parameters?: Record<string, number | string | boolean> | undefined;
                assets?: Record<string, string | Uint8Array | ArrayBuffer> | undefined;
                maxAttempts?: number | undefined;
            }
            class DesignReferenceForDto {
                constructor(document?: Models.OCCT.DesignDocument, body?: string, faces?: number[], edges?: number[], configuration?: string, parameters?: Record<string, number | string | boolean>, assets?: Record<string, string | Uint8Array | ArrayBuffer>, nudge?: boolean);
                document: Models.OCCT.DesignDocument;
                body: string;
                faces?: number[] | undefined;
                edges?: number[] | undefined;
                configuration?: string | undefined;
                parameters?: Record<string, number | string | boolean> | undefined;
                assets?: Record<string, string | Uint8Array | ArrayBuffer> | undefined;
                nudge?: boolean | undefined;
            }
            class DesignClashesDto {
                constructor(document?: Models.OCCT.DesignDocument, documents?: Models.OCCT.DesignDocument[], configuration?: string, parameters?: Record<string, number | string | boolean>, assets?: Record<string, string | Uint8Array | ArrayBuffer>, clearance?: number, minimumVolume?: number, allowed?: [
                    string,
                    string
                ][]);
                document: Models.OCCT.DesignDocument;
                documents?: Models.OCCT.DesignDocument[] | undefined;
                configuration?: string | undefined;
                parameters?: Record<string, number | string | boolean> | undefined;
                assets?: Record<string, string | Uint8Array | ArrayBuffer> | undefined;
                clearance?: number | undefined;
                minimumVolume?: number | undefined;
                allowed?: [
                    string,
                    string
                ][] | undefined;
            }
            class DesignFromStepDto {
                constructor(step?: string | Uint8Array | ArrayBuffer, name?: string, seed?: string, folder?: string, unit?: Base.unitOfLengthEnum);
                step: string | Uint8Array | ArrayBuffer;
                name?: string | undefined;
                seed?: string | undefined;
                folder?: string | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class DesignSectionDto<T> {
                constructor(build?: Models.OCCT.DesignSectionSource<T>, frame?: Base.Frame, cut?: boolean, tolerance?: number);
                build: Models.OCCT.DesignSectionSource<T>;
                frame: Base.Frame;
                cut?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class BuildRecipeDto {
                constructor(recipe?: Base.Recipe, adjustZtoY?: boolean, emptyWhenFailed?: boolean, facetedMeshes?: boolean, maxTriangles?: number, upAxis?: Base.upAxisConversionEnum);
                recipe: Base.Recipe;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustZtoY?: boolean | undefined;
                emptyWhenFailed?: boolean | undefined;
                facetedMeshes?: boolean | undefined;
                maxTriangles?: number | undefined;
            }
            class BuildRecipeDocumentDto {
                constructor(recipe?: Base.Recipe, name?: string, groupBy?: string, emptyWhenFailed?: boolean, facetedMeshes?: boolean, maxTriangles?: number);
                recipe: Base.Recipe;
                name?: string | undefined;
                groupBy?: string | undefined;
                emptyWhenFailed?: boolean | undefined;
                facetedMeshes?: boolean | undefined;
                maxTriangles?: number | undefined;
            }
            class DescribeRecipeDto<T> {
                constructor(shape?: T, millimetresPerUnit?: number, ifcSurfaces?: boolean);
                shape: T;
                millimetresPerUnit?: number | undefined;
                ifcSurfaces?: boolean | undefined;
            }
            abstract class SpurGearSharedDto {
                module?: number | undefined;
                teeth?: number | undefined;
                pressureAngle?: number | undefined;
                profileShift?: number | undefined;
                backlash?: number | undefined;
                addendum?: number | undefined;
                dedendum?: number | undefined;
                rootFillet?: number | undefined;
                rotation?: number | undefined;
                frame?: Base.Frame | undefined;
            }
            class SpurGearProfileDto extends SpurGearSharedDto {
                constructor(makeFace?: boolean, module?: number, teeth?: number, pressureAngle?: number, profileShift?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number, rotation?: number, frame?: Base.Frame);
                makeFace?: boolean | undefined;
            }
            class SpurGearDto extends SpurGearSharedDto {
                constructor(width?: number, bore?: number, hub?: number, hubLength?: number, keyway?: boolean, module?: number, teeth?: number, pressureAngle?: number, profileShift?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number, rotation?: number, frame?: Base.Frame, unit?: Base.unitOfLengthEnum, keyStandard?: Engineering.keyStandardEnum);
                width?: number | undefined;
                bore?: number | undefined;
                hub?: number | undefined;
                hubLength?: number | undefined;
                keyway?: boolean | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                keyStandard?: Engineering.keyStandardEnum | undefined;
            }
            abstract class RackSharedDto {
                module?: number | undefined;
                teeth?: number | undefined;
                pressureAngle?: number | undefined;
                backlash?: number | undefined;
                addendum?: number | undefined;
                dedendum?: number | undefined;
                rootFillet?: number | undefined;
                height?: number | undefined;
                frame?: Base.Frame | undefined;
            }
            class RackProfileDto extends RackSharedDto {
                constructor(makeFace?: boolean, module?: number, teeth?: number, pressureAngle?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number, height?: number, frame?: Base.Frame);
                makeFace?: boolean | undefined;
            }
            class RackDto extends RackSharedDto {
                constructor(width?: number, module?: number, teeth?: number, pressureAngle?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number, height?: number, frame?: Base.Frame);
                width?: number | undefined;
            }
            abstract class RingGearSharedDto {
                module?: number | undefined;
                teeth?: number | undefined;
                pressureAngle?: number | undefined;
                backlash?: number | undefined;
                addendum?: number | undefined;
                dedendum?: number | undefined;
                rootFillet?: number | undefined;
                rim?: number | undefined;
                rotation?: number | undefined;
                frame?: Base.Frame | undefined;
            }
            class RingGearProfileDto extends RingGearSharedDto {
                constructor(makeFace?: boolean, module?: number, teeth?: number, pressureAngle?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number, rim?: number, rotation?: number, frame?: Base.Frame);
                makeFace?: boolean | undefined;
            }
            class RingGearDto extends RingGearSharedDto {
                constructor(width?: number, module?: number, teeth?: number, pressureAngle?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number, rim?: number, rotation?: number, frame?: Base.Frame);
                width?: number | undefined;
            }
            class HelicalGearDto {
                constructor(width?: number, bore?: number, hub?: number, hubLength?: number, keyway?: boolean, module?: number, teeth?: number, helixAngle?: number, herringbone?: boolean, pressureAngle?: number, profileShift?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number, rotation?: number, frame?: Base.Frame, unit?: Base.unitOfLengthEnum, keyStandard?: Engineering.keyStandardEnum);
                module?: number | undefined;
                teeth?: number | undefined;
                helixAngle?: number | undefined;
                herringbone?: boolean | undefined;
                pressureAngle?: number | undefined;
                profileShift?: number | undefined;
                backlash?: number | undefined;
                addendum?: number | undefined;
                dedendum?: number | undefined;
                rootFillet?: number | undefined;
                rotation?: number | undefined;
                frame?: Base.Frame | undefined;
                width?: number | undefined;
                bore?: number | undefined;
                hub?: number | undefined;
                hubLength?: number | undefined;
                keyway?: boolean | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                keyStandard?: Engineering.keyStandardEnum | undefined;
            }
            class BevelGearDto {
                constructor(faceWidth?: number, bore?: number, module?: number, teeth?: number, mateTeeth?: number, shaftAngle?: number, pressureAngle?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number, rotation?: number, frame?: Base.Frame);
                module?: number | undefined;
                teeth?: number | undefined;
                mateTeeth?: number | undefined;
                shaftAngle?: number | undefined;
                pressureAngle?: number | undefined;
                backlash?: number | undefined;
                addendum?: number | undefined;
                dedendum?: number | undefined;
                rootFillet?: number | undefined;
                faceWidth?: number | undefined;
                bore?: number | undefined;
                rotation?: number | undefined;
                frame?: Base.Frame | undefined;
            }
            abstract class IsoFastenerSharedDto {
                size?: Engineering.isoThreadSizeEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                frame?: Base.Frame | undefined;
            }
            abstract class IsoScrewSharedDto extends IsoFastenerSharedDto {
                length?: number | undefined;
                modelledThread?: boolean | undefined;
            }
            class IsoSocketHeadCapScrewDto extends IsoScrewSharedDto {
                constructor(size?: Engineering.isoThreadSizeEnum, length?: number, modelledThread?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
            }
            class IsoFlatHeadScrewDto extends IsoFastenerSharedDto {
                constructor(size?: Engineering.isoThreadSizeEnum, length?: number, modelledThread?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                length?: number | undefined;
                modelledThread?: boolean | undefined;
            }
            class IsoHexBoltDto extends IsoScrewSharedDto {
                constructor(size?: Engineering.isoThreadSizeEnum, length?: number, fullyThreaded?: boolean, modelledThread?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                fullyThreaded?: boolean | undefined;
            }
            class IsoFlangeBoltDto {
                constructor(size?: Engineering.isoThreadSizeEnum, length?: number, fullyThreaded?: boolean, modelledThread?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                fullyThreaded?: boolean | undefined;
                length?: number | undefined;
                modelledThread?: boolean | undefined;
                size?: Engineering.isoThreadSizeEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                frame?: Base.Frame | undefined;
            }
            class IsoHexNutDto extends IsoFastenerSharedDto {
                constructor(size?: Engineering.isoThreadSizeEnum, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
            }
            class IsoFlangeNutDto {
                constructor(size?: Engineering.isoThreadSizeEnum, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                size?: Engineering.isoThreadSizeEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                frame?: Base.Frame | undefined;
            }
            class IsoWasherDto extends IsoFastenerSharedDto {
                constructor(size?: Engineering.isoThreadSizeEnum, chamfered?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                chamfered?: boolean | undefined;
            }
            class IsoSetScrewDto extends IsoFastenerSharedDto {
                constructor(size?: Engineering.isoThreadSizeEnum, length?: number, point?: Engineering.isoSetScrewPointEnum, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                point?: Engineering.isoSetScrewPointEnum | undefined;
                length?: number | undefined;
            }
            class DowelPinDto {
                constructor(diameter?: number, length?: number, frame?: Base.Frame);
                diameter?: number | undefined;
                length?: number | undefined;
                frame?: Base.Frame | undefined;
            }
            class CompressionSpringDto {
                constructor(wireDiameter?: number, diameter?: number, activeCoils?: number, length?: number, frame?: Base.Frame);
                wireDiameter?: number | undefined;
                diameter?: number | undefined;
                activeCoils?: number | undefined;
                length?: number | undefined;
                frame?: Base.Frame | undefined;
            }
            class IsoBallBearingDto {
                constructor(designation?: Engineering.isoBallBearingEnum, shields?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                designation?: Engineering.isoBallBearingEnum | undefined;
                shields?: boolean | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                frame?: Base.Frame | undefined;
            }
            class DinParallelKeyDto {
                constructor(shaftDiameter?: number, length?: number, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                shaftDiameter?: number | undefined;
                length?: number | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                frame?: Base.Frame | undefined;
            }
            class DinRetainingRingDto {
                constructor(kind?: Engineering.retainingRingKindEnum, diameter?: number, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                kind?: Engineering.retainingRingKindEnum | undefined;
                diameter?: number | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                frame?: Base.Frame | undefined;
            }
            abstract class AnsiFastenerSharedDto {
                size?: Engineering.ansiThreadSizeEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                frame?: Base.Frame | undefined;
            }
            abstract class AnsiScrewSharedDto extends AnsiFastenerSharedDto {
                series?: Engineering.ansiThreadSeriesEnum | undefined;
                length?: number | undefined;
                modelledThread?: boolean | undefined;
            }
            class AnsiSocketHeadCapScrewDto extends AnsiScrewSharedDto {
                constructor(size?: Engineering.ansiThreadSizeEnum, series?: Engineering.ansiThreadSeriesEnum, length?: number, modelledThread?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
            }
            class AnsiFlatHeadScrewDto extends AnsiFastenerSharedDto {
                constructor(size?: Engineering.ansiThreadSizeEnum, series?: Engineering.ansiThreadSeriesEnum, length?: number, modelledThread?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                series?: Engineering.ansiThreadSeriesEnum | undefined;
                length?: number | undefined;
                modelledThread?: boolean | undefined;
            }
            class AnsiHexBoltDto extends AnsiScrewSharedDto {
                constructor(size?: Engineering.ansiThreadSizeEnum, series?: Engineering.ansiThreadSeriesEnum, length?: number, fullyThreaded?: boolean, modelledThread?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                fullyThreaded?: boolean | undefined;
            }
            class AnsiFlangeBoltDto extends AnsiScrewSharedDto {
                constructor(size?: Engineering.ansiThreadSizeEnum, series?: Engineering.ansiThreadSeriesEnum, length?: number, fullyThreaded?: boolean, modelledThread?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                fullyThreaded?: boolean | undefined;
            }
            class AnsiHexNutDto extends AnsiFastenerSharedDto {
                constructor(size?: Engineering.ansiThreadSizeEnum, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
            }
            class AnsiFlangeNutDto extends AnsiFastenerSharedDto {
                constructor(size?: Engineering.ansiThreadSizeEnum, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
            }
            class AnsiWasherDto extends AnsiFastenerSharedDto {
                constructor(size?: Engineering.ansiThreadSizeEnum, series?: Engineering.ansiWasherSeriesEnum, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                series?: Engineering.ansiWasherSeriesEnum | undefined;
            }
            class AnsiSetScrewDto extends AnsiFastenerSharedDto {
                constructor(size?: Engineering.ansiThreadSizeEnum, series?: Engineering.ansiThreadSeriesEnum, length?: number, point?: Engineering.ansiSetScrewPointEnum, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                series?: Engineering.ansiThreadSeriesEnum | undefined;
                point?: Engineering.ansiSetScrewPointEnum | undefined;
                length?: number | undefined;
            }
            class AnsiBallBearingDto {
                constructor(designation?: Engineering.ansiBallBearingEnum, shields?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                designation?: Engineering.ansiBallBearingEnum | undefined;
                shields?: boolean | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                frame?: Base.Frame | undefined;
            }
            class AnsiParallelKeyDto {
                constructor(shaftDiameter?: number, length?: number, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                shaftDiameter?: number | undefined;
                length?: number | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                frame?: Base.Frame | undefined;
            }
            class AnsiRetainingRingDto {
                constructor(kind?: Engineering.retainingRingKindEnum, diameter?: number, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                kind?: Engineering.retainingRingKindEnum | undefined;
                diameter?: number | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                frame?: Base.Frame | undefined;
            }
            abstract class MachiningFrameSharedDto {
                frame?: Base.Frame | undefined;
            }
            abstract class DinMachiningSharedDto extends MachiningFrameSharedDto {
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class DinKeywayToolDto extends DinMachiningSharedDto {
                constructor(diameter?: number, length?: number, inHub?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                diameter?: number | undefined;
                length?: number | undefined;
                inHub?: boolean | undefined;
            }
            class DinKeywayDto<T> extends DinKeywayToolDto {
                constructor(shape?: T, diameter?: number, length?: number, inHub?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                shape: T;
            }
            class FlatToolDto extends MachiningFrameSharedDto {
                constructor(diameter?: number, depth?: number, length?: number, frame?: Base.Frame);
                diameter?: number | undefined;
                depth?: number | undefined;
                length?: number | undefined;
            }
            class FlatDto<T> extends FlatToolDto {
                constructor(shape?: T, diameter?: number, depth?: number, length?: number, frame?: Base.Frame);
                shape: T;
            }
            class DinRingGrooveToolDto extends DinMachiningSharedDto {
                constructor(kind?: Engineering.retainingRingKindEnum, diameter?: number, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                kind?: Engineering.retainingRingKindEnum | undefined;
                diameter?: number | undefined;
            }
            class DinRingGrooveDto<T> extends DinRingGrooveToolDto {
                constructor(shape?: T, kind?: Engineering.retainingRingKindEnum, diameter?: number, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                shape: T;
            }
            class DinKnurlToolDto extends DinMachiningSharedDto {
                constructor(diameter?: number, length?: number, pitch?: number, pattern?: Engineering.knurlPatternEnum, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                diameter?: number | undefined;
                length?: number | undefined;
                pitch?: number | undefined;
                pattern?: Engineering.knurlPatternEnum | undefined;
            }
            class DinKnurlDto<T> extends DinKnurlToolDto {
                constructor(shape?: T, diameter?: number, length?: number, pitch?: number, pattern?: Engineering.knurlPatternEnum, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                shape: T;
            }
            class DinSplineDto extends DinMachiningSharedDto {
                constructor(referenceDiameter?: number, module?: number, length?: number, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                referenceDiameter?: number | undefined;
                module?: number | undefined;
                length?: number | undefined;
            }
            class DinSplinedHubDto<T> extends DinSplineDto {
                constructor(shape?: T, referenceDiameter?: number, module?: number, length?: number, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                shape: T;
            }
            class IsoThreadToolDto {
                constructor(size?: Engineering.isoThreadSizeEnum, pitch?: number, length?: number, internal?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                size?: Engineering.isoThreadSizeEnum | undefined;
                pitch?: number | undefined;
                length?: number | undefined;
                internal?: boolean | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                frame?: Base.Frame | undefined;
            }
            class IsoThreadCutDto<T> extends IsoThreadToolDto {
                constructor(shape?: T, size?: Engineering.isoThreadSizeEnum, pitch?: number, length?: number, internal?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                shape: T;
            }
            abstract class AnsiMachiningSharedDto extends MachiningFrameSharedDto {
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class AnsiKeywayToolDto extends AnsiMachiningSharedDto {
                constructor(diameter?: number, length?: number, inHub?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                diameter?: number | undefined;
                length?: number | undefined;
                inHub?: boolean | undefined;
            }
            class AnsiKeywayDto<T> extends AnsiKeywayToolDto {
                constructor(shape?: T, diameter?: number, length?: number, inHub?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                shape: T;
            }
            class AnsiRingGrooveToolDto extends AnsiMachiningSharedDto {
                constructor(kind?: Engineering.retainingRingKindEnum, diameter?: number, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                kind?: Engineering.retainingRingKindEnum | undefined;
                diameter?: number | undefined;
            }
            class AnsiRingGrooveDto<T> extends AnsiRingGrooveToolDto {
                constructor(shape?: T, kind?: Engineering.retainingRingKindEnum, diameter?: number, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                shape: T;
            }
            class AnsiKnurlToolDto extends AnsiMachiningSharedDto {
                constructor(diameter?: number, length?: number, diametralPitch?: number, pattern?: Engineering.knurlPatternEnum, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                diameter?: number | undefined;
                length?: number | undefined;
                diametralPitch?: number | undefined;
                pattern?: Engineering.knurlPatternEnum | undefined;
            }
            class AnsiKnurlDto<T> extends AnsiKnurlToolDto {
                constructor(shape?: T, diameter?: number, length?: number, diametralPitch?: number, pattern?: Engineering.knurlPatternEnum, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                shape: T;
            }
            class AnsiSplineDto extends AnsiMachiningSharedDto {
                constructor(teeth?: number, pitch?: Engineering.ansiSplinePitchEnum, length?: number, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                teeth?: number | undefined;
                pitch?: Engineering.ansiSplinePitchEnum | undefined;
                length?: number | undefined;
            }
            class AnsiSplinedHubDto<T> extends AnsiSplineDto {
                constructor(shape?: T, teeth?: number, pitch?: Engineering.ansiSplinePitchEnum, length?: number, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                shape: T;
            }
            class AnsiThreadToolDto {
                constructor(size?: Engineering.ansiThreadSizeEnum, series?: Engineering.ansiThreadSeriesEnum, threadsPerInch?: number, length?: number, internal?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                size?: Engineering.ansiThreadSizeEnum | undefined;
                series?: Engineering.ansiThreadSeriesEnum | undefined;
                threadsPerInch?: number | undefined;
                length?: number | undefined;
                internal?: boolean | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                frame?: Base.Frame | undefined;
            }
            class AnsiThreadCutDto<T> extends AnsiThreadToolDto {
                constructor(shape?: T, size?: Engineering.ansiThreadSizeEnum, series?: Engineering.ansiThreadSeriesEnum, threadsPerInch?: number, length?: number, internal?: boolean, unit?: Base.unitOfLengthEnum, frame?: Base.Frame);
                shape: T;
            }
            class SheetMetalBendTableRowDto {
                constructor(thickness?: number, radius?: number, angle?: number, gives?: sheetMetalBendTableValueEnum, value?: number);
                thickness?: number | undefined;
                radius?: number | undefined;
                angle?: number | undefined;
                gives?: sheetMetalBendTableValueEnum | undefined;
                value?: number | undefined;
            }
            class SheetMetalFlangeSegmentDto {
                constructor(angle?: number, length?: number, bendRadius?: number);
                angle?: number | undefined;
                length?: number | undefined;
                bendRadius?: number | undefined;
            }
            abstract class SheetMetalStartSharedDto {
                constructor(bendRadius?: number, kFactor?: number, bendTable?: SheetMetalBendTableRowDto[], relief?: sheetMetalReliefEnum, reliefWidth?: number, reliefDepth?: number, cornerRelief?: sheetMetalCornerReliefEnum, cornerReliefSize?: number, minimumFlange?: number, minimumRadius?: number, name?: string);
                bendRadius?: number | undefined;
                kFactor?: number | undefined;
                bendTable?: SheetMetalBendTableRowDto[] | undefined;
                relief?: sheetMetalReliefEnum | undefined;
                reliefWidth?: number | undefined;
                reliefDepth?: number | undefined;
                cornerRelief?: sheetMetalCornerReliefEnum | undefined;
                cornerReliefSize?: number | undefined;
                minimumFlange?: number | undefined;
                minimumRadius?: number | undefined;
                name?: string | undefined;
            }
            class SheetMetalPlateDto<F> extends SheetMetalStartSharedDto {
                constructor(face?: F, thickness?: number, side?: sheetMetalPlateSideEnum, bendRadius?: number, kFactor?: number, bendTable?: SheetMetalBendTableRowDto[], relief?: sheetMetalReliefEnum, reliefWidth?: number, reliefDepth?: number, cornerRelief?: sheetMetalCornerReliefEnum, cornerReliefSize?: number, minimumFlange?: number, minimumRadius?: number, name?: string);
                face: F;
                thickness?: number | undefined;
                side?: sheetMetalPlateSideEnum | undefined;
            }
            class SheetMetalContourDto<W> extends SheetMetalStartSharedDto {
                constructor(profile?: W, direction?: Base.Vector3, length?: number, thickness?: number, side?: sheetMetalContourSideEnum, symmetric?: boolean, bendRadius?: number, kFactor?: number, bendTable?: SheetMetalBendTableRowDto[], relief?: sheetMetalReliefEnum, reliefWidth?: number, reliefDepth?: number, cornerRelief?: sheetMetalCornerReliefEnum, cornerReliefSize?: number, minimumFlange?: number, minimumRadius?: number, name?: string);
                profile: W;
                direction?: Base.Vector3 | undefined;
                length?: number | undefined;
                thickness?: number | undefined;
                side?: sheetMetalContourSideEnum | undefined;
                symmetric?: boolean | undefined;
            }
            class SheetMetalLoftDto<W> extends SheetMetalStartSharedDto {
                constructor(first?: W, second?: W, thickness?: number, side?: sheetMetalLoftSideEnum, method?: sheetMetalLoftMethodEnum, facetsPerBend?: number, gap?: number, filletRadius?: number, bendRadius?: number, kFactor?: number, bendTable?: SheetMetalBendTableRowDto[], relief?: sheetMetalReliefEnum, reliefWidth?: number, reliefDepth?: number, cornerRelief?: sheetMetalCornerReliefEnum, cornerReliefSize?: number, minimumFlange?: number, minimumRadius?: number, name?: string);
                first: W;
                second: W;
                thickness?: number | undefined;
                side?: sheetMetalLoftSideEnum | undefined;
                method?: sheetMetalLoftMethodEnum | undefined;
                facetsPerBend?: number | undefined;
                gap?: number | undefined;
                filletRadius?: number | undefined;
            }
            class SheetMetalSweepDto<W> extends SheetMetalStartSharedDto {
                constructor(profile?: W, path?: W, thickness?: number, side?: sheetMetalContourSideEnum, gap?: number, bendRadius?: number, kFactor?: number, bendTable?: SheetMetalBendTableRowDto[], relief?: sheetMetalReliefEnum, reliefWidth?: number, reliefDepth?: number, cornerRelief?: sheetMetalCornerReliefEnum, cornerReliefSize?: number, minimumFlange?: number, minimumRadius?: number, name?: string);
                profile: W;
                path: W;
                thickness?: number | undefined;
                side?: sheetMetalContourSideEnum | undefined;
                gap?: number | undefined;
            }
            class SheetMetalFlangeDto<T, F, E, W> {
                constructor(part?: Models.OCCT.SheetPart<T>, insideFace?: F, edge?: E, angle?: number, length?: number, direction?: sheetMetalBendDirectionEnum, lengthReference?: sheetMetalLengthReferenceEnum, position?: sheetMetalFlangePositionEnum, extentStart?: number, extentEnd?: number, startSideAngle?: number, startSideOffset?: number, endSideAngle?: number, endSideOffset?: number, taperFrom?: sheetMetalTaperFromEnum, profile?: SheetMetalFlangeSegmentDto[], outline?: W, bendRadius?: number, kFactor?: number, relief?: sheetMetalReliefEnum, reliefWidth?: number, reliefDepth?: number, startCornerRelief?: sheetMetalCornerReliefEnum, startCornerReliefSize?: number, endCornerRelief?: sheetMetalCornerReliefEnum, endCornerReliefSize?: number, name?: string);
                part: Models.OCCT.SheetPart<T>;
                insideFace: F;
                edge: E;
                angle?: number | undefined;
                length?: number | undefined;
                direction?: sheetMetalBendDirectionEnum | undefined;
                lengthReference?: sheetMetalLengthReferenceEnum | undefined;
                position?: sheetMetalFlangePositionEnum | undefined;
                extentStart?: number | undefined;
                extentEnd?: number | undefined;
                startSideAngle?: number | undefined;
                startSideOffset?: number | undefined;
                endSideAngle?: number | undefined;
                endSideOffset?: number | undefined;
                taperFrom?: sheetMetalTaperFromEnum | undefined;
                profile?: SheetMetalFlangeSegmentDto[] | undefined;
                outline?: W | undefined;
                bendRadius?: number | undefined;
                kFactor?: number | undefined;
                relief?: sheetMetalReliefEnum | undefined;
                reliefWidth?: number | undefined;
                reliefDepth?: number | undefined;
                startCornerRelief?: sheetMetalCornerReliefEnum | undefined;
                startCornerReliefSize?: number | undefined;
                endCornerRelief?: sheetMetalCornerReliefEnum | undefined;
                endCornerReliefSize?: number | undefined;
                name?: string | undefined;
            }
            class SheetMetalFlangesDto<T, F, E> {
                constructor(part?: Models.OCCT.SheetPart<T>, insideFace?: F, edges?: E[], angle?: number, length?: number, direction?: sheetMetalBendDirectionEnum, lengthReference?: sheetMetalLengthReferenceEnum, position?: sheetMetalFlangePositionEnum, gap?: number, cornerRelief?: sheetMetalCornerReliefEnum, cornerReliefSize?: number, bendRadius?: number, kFactor?: number, name?: string);
                part: Models.OCCT.SheetPart<T>;
                insideFace: F;
                edges: E[];
                angle?: number | undefined;
                length?: number | undefined;
                direction?: sheetMetalBendDirectionEnum | undefined;
                lengthReference?: sheetMetalLengthReferenceEnum | undefined;
                position?: sheetMetalFlangePositionEnum | undefined;
                gap?: number | undefined;
                cornerRelief?: sheetMetalCornerReliefEnum | undefined;
                cornerReliefSize?: number | undefined;
                bendRadius?: number | undefined;
                kFactor?: number | undefined;
                name?: string | undefined;
            }
            class SheetMetalHemDto<T, F, E> {
                constructor(part?: Models.OCCT.SheetPart<T>, insideFace?: F, edge?: E, style?: sheetMetalHemStyleEnum, length?: number, direction?: sheetMetalBendDirectionEnum, position?: sheetMetalHemPositionEnum, gap?: number, radius?: number, angle?: number, extentStart?: number, extentEnd?: number, kFactor?: number, relief?: sheetMetalReliefEnum, reliefWidth?: number, reliefDepth?: number, startCornerRelief?: sheetMetalCornerReliefEnum, startCornerReliefSize?: number, endCornerRelief?: sheetMetalCornerReliefEnum, endCornerReliefSize?: number, name?: string);
                part: Models.OCCT.SheetPart<T>;
                insideFace: F;
                edge: E;
                style?: sheetMetalHemStyleEnum | undefined;
                length?: number | undefined;
                direction?: sheetMetalBendDirectionEnum | undefined;
                position?: sheetMetalHemPositionEnum | undefined;
                gap?: number | undefined;
                radius?: number | undefined;
                angle?: number | undefined;
                extentStart?: number | undefined;
                extentEnd?: number | undefined;
                kFactor?: number | undefined;
                relief?: sheetMetalReliefEnum | undefined;
                reliefWidth?: number | undefined;
                reliefDepth?: number | undefined;
                startCornerRelief?: sheetMetalCornerReliefEnum | undefined;
                startCornerReliefSize?: number | undefined;
                endCornerRelief?: sheetMetalCornerReliefEnum | undefined;
                endCornerReliefSize?: number | undefined;
                name?: string | undefined;
            }
            class SheetMetalBendDto<T, F> {
                constructor(part?: Models.OCCT.SheetPart<T>, insideFace?: F, from?: Base.Point3, to?: Base.Point3, angle?: number, direction?: sheetMetalBendDirectionEnum, position?: sheetMetalFoldPositionEnum, fixed?: sheetMetalFixedSideEnum, offset?: number, bendRadius?: number, kFactor?: number, name?: string);
                part: Models.OCCT.SheetPart<T>;
                insideFace: F;
                from: Base.Point3;
                to: Base.Point3;
                angle?: number | undefined;
                direction?: sheetMetalBendDirectionEnum | undefined;
                position?: sheetMetalFoldPositionEnum | undefined;
                fixed?: sheetMetalFixedSideEnum | undefined;
                offset?: number | undefined;
                bendRadius?: number | undefined;
                kFactor?: number | undefined;
                name?: string | undefined;
            }
            class SheetMetalLanceDto<T, F> {
                constructor(part?: Models.OCCT.SheetPart<T>, insideFace?: F, from?: Base.Point3, to?: Base.Point3, depth?: number, angle?: number, direction?: sheetMetalBendDirectionEnum, position?: sheetMetalFoldPositionEnum, fixed?: sheetMetalFixedSideEnum, kerf?: number, bendRadius?: number, kFactor?: number, name?: string);
                part: Models.OCCT.SheetPart<T>;
                insideFace: F;
                from: Base.Point3;
                to: Base.Point3;
                depth?: number | undefined;
                angle?: number | undefined;
                direction?: sheetMetalBendDirectionEnum | undefined;
                position?: sheetMetalFoldPositionEnum | undefined;
                fixed?: sheetMetalFixedSideEnum | undefined;
                kerf?: number | undefined;
                bendRadius?: number | undefined;
                kFactor?: number | undefined;
                name?: string | undefined;
            }
            class SheetMetalJoinDto<T, F, E> {
                constructor(first?: Models.OCCT.SheetPart<T>, firstInsideFace?: F, firstEdge?: E, second?: Models.OCCT.SheetPart<T>, secondInsideFace?: F, secondEdge?: E, bendRadius?: number, endRadius?: number, kFactor?: number, relief?: sheetMetalReliefEnum, reliefWidth?: number, reliefDepth?: number, name?: string);
                first: Models.OCCT.SheetPart<T>;
                firstInsideFace: F;
                firstEdge: E;
                second: Models.OCCT.SheetPart<T>;
                secondInsideFace: F;
                secondEdge: E;
                bendRadius?: number | undefined;
                endRadius?: number | undefined;
                kFactor?: number | undefined;
                relief?: sheetMetalReliefEnum | undefined;
                reliefWidth?: number | undefined;
                reliefDepth?: number | undefined;
                name?: string | undefined;
            }
            class SheetMetalCloseCornerDto<T, F> {
                constructor(part?: Models.OCCT.SheetPart<T>, firstInsideFace?: F, firstEndFace?: F, secondInsideFace?: F, secondEndFace?: F, kind?: sheetMetalClosureEnum, gap?: number, name?: string);
                part: Models.OCCT.SheetPart<T>;
                firstInsideFace: F;
                firstEndFace: F;
                secondInsideFace: F;
                secondEndFace: F;
                kind?: sheetMetalClosureEnum | undefined;
                gap?: number | undefined;
                name?: string | undefined;
            }
            class SheetMetalRipDto<T, F> {
                constructor(part?: Models.OCCT.SheetPart<T>, insideFace?: F, from?: Base.Point3, to?: Base.Point3, gap?: number, name?: string);
                part: Models.OCCT.SheetPart<T>;
                insideFace: F;
                from: Base.Point3;
                to: Base.Point3;
                gap?: number | undefined;
                name?: string | undefined;
            }
            class SheetMetalRipEdgeDto<T, E> {
                constructor(part?: Models.OCCT.SheetPart<T>, edge?: E, gap?: number, name?: string);
                part: Models.OCCT.SheetPart<T>;
                edge: E;
                gap?: number | undefined;
                name?: string | undefined;
            }
            class SheetMetalTabDto<T, F> {
                constructor(part?: Models.OCCT.SheetPart<T>, insideFace?: F, tab?: F);
                part: Models.OCCT.SheetPart<T>;
                insideFace: F;
                tab: F;
            }
            class SheetMetalCutDto<T, F, W> {
                constructor(part?: Models.OCCT.SheetPart<T>, face?: F, profiles?: W[], depth?: number, name?: string);
                part: Models.OCCT.SheetPart<T>;
                face: F;
                profiles: W[];
                depth?: number | undefined;
                name?: string | undefined;
            }
            class SheetMetalRoundCornersDto<T, F> {
                constructor(part?: Models.OCCT.SheetPart<T>, insideFace?: F, size?: number, kind?: sheetMetalCornerKindEnum, style?: sheetMetalCornerStyleEnum, at?: Base.Point3[]);
                part: Models.OCCT.SheetPart<T>;
                insideFace: F;
                size?: number | undefined;
                kind?: sheetMetalCornerKindEnum | undefined;
                style?: sheetMetalCornerStyleEnum | undefined;
                at?: Base.Point3[] | undefined;
            }
            class SheetMetalTransformDto<T> {
                constructor(part?: Models.OCCT.SheetPart<T>, transformation?: Base.TransformMatrix | Base.TransformMatrixes);
                part: Models.OCCT.SheetPart<T>;
                transformation: Base.TransformMatrix | Base.TransformMatrixes;
            }
            class SheetMetalFormDto<T, F, W> {
                constructor(part?: Models.OCCT.SheetPart<T>, face?: F, kind?: sheetMetalFormEnum, points?: Base.Point3[], curves?: W[], along?: Base.Vector3, direction?: sheetMetalBendDirectionEnum, length?: number, width?: number, height?: number, depth?: number, diameter?: number, draft?: number, angle?: number, kerf?: number, bendRadius?: number, kFactor?: number, name?: string);
                part: Models.OCCT.SheetPart<T>;
                face: F;
                kind?: sheetMetalFormEnum | undefined;
                points?: Base.Point3[] | undefined;
                curves?: W[] | undefined;
                along?: Base.Vector3 | undefined;
                direction?: sheetMetalBendDirectionEnum | undefined;
                length?: number | undefined;
                width?: number | undefined;
                height?: number | undefined;
                depth?: number | undefined;
                diameter?: number | undefined;
                draft?: number | undefined;
                angle?: number | undefined;
                kerf?: number | undefined;
                bendRadius?: number | undefined;
                kFactor?: number | undefined;
                name?: string | undefined;
            }
            class SheetMetalGussetDto<T> {
                constructor(part?: Models.OCCT.SheetPart<T>, across?: string, positions?: number[], width?: number, depth?: number, bendRadius?: number, name?: string);
                part: Models.OCCT.SheetPart<T>;
                across: string;
                positions: number[];
                width?: number | undefined;
                depth?: number | undefined;
                bendRadius?: number | undefined;
                name?: string | undefined;
            }
            class SheetMetalPartDto<T> {
                constructor(part?: Models.OCCT.SheetPart<T>);
                part: Models.OCCT.SheetPart<T>;
            }
            class SheetMetalRegionDto<T> {
                constructor(part?: Models.OCCT.SheetPart<T>, region?: string);
                part: Models.OCCT.SheetPart<T>;
                region: string;
            }
            class SheetMetalRoleDto<T> {
                constructor(part?: Models.OCCT.SheetPart<T>, role?: string);
                part: Models.OCCT.SheetPart<T>;
                role: string;
            }
            class SheetMetalEdgeNearestDto<T> {
                constructor(part?: Models.OCCT.SheetPart<T>, region?: string, point?: Base.Point3);
                part: Models.OCCT.SheetPart<T>;
                region: string;
                point: Base.Point3;
            }
            class SheetMetalEdgeTowardDto<T> {
                constructor(part?: Models.OCCT.SheetPart<T>, region?: string, direction?: Base.Vector3);
                part: Models.OCCT.SheetPart<T>;
                region: string;
                direction: Base.Vector3;
            }
            class SheetMetalEndFaceTowardDto<T> {
                constructor(part?: Models.OCCT.SheetPart<T>, region?: string, direction?: Base.Vector3);
                part: Models.OCCT.SheetPart<T>;
                region: string;
                direction: Base.Vector3;
            }
            class SheetMetalEdgeBetweenDto<T> {
                constructor(part?: Models.OCCT.SheetPart<T>, first?: string, second?: string);
                part: Models.OCCT.SheetPart<T>;
                first: string;
                second: string;
            }
            class SheetMetalColorByKindDto<T> {
                constructor(part?: Models.OCCT.SheetPart<T>, regionColor?: Base.Color, bendColor?: Base.Color, formedColor?: Base.Color, formColor?: Base.Color, wallColor?: Base.Color, insideColor?: Base.Color, outsideColor?: Base.Color, edgeColor?: Base.Color, tangentEdgeColor?: Base.Color);
                part: Models.OCCT.SheetPart<T>;
                regionColor?: Base.Color | undefined;
                bendColor?: Base.Color | undefined;
                formedColor?: Base.Color | undefined;
                formColor?: Base.Color | undefined;
                wallColor?: Base.Color | undefined;
                insideColor?: Base.Color | undefined;
                outsideColor?: Base.Color | undefined;
                edgeColor?: Base.Color | undefined;
                tangentEdgeColor?: Base.Color | undefined;
            }
            class SheetMetalBendLinesDto<T> {
                constructor(part?: Models.OCCT.SheetPart<T>, kind?: sheetMetalBendLineEnum, bend?: string, lift?: number);
                part: Models.OCCT.SheetPart<T>;
                kind?: sheetMetalBendLineEnum | undefined;
                bend?: string | undefined;
                lift?: number | undefined;
            }
            class VoronoiCells2dDto<F> {
                constructor(face?: F, seeds?: Base.Point3[], weights?: number[], output?: voronoiCells2dOutputEnum, walls?: boolean, outsideSeeds?: voronoiOutsideSeedsEnum, coincidentSeeds?: voronoiCoincidentSeedsEnum);
                face: F;
                seeds: Base.Point3[];
                weights?: number[] | undefined;
                output?: voronoiCells2dOutputEnum | undefined;
                walls?: boolean | undefined;
                outsideSeeds?: voronoiOutsideSeedsEnum | undefined;
                coincidentSeeds?: voronoiCoincidentSeedsEnum | undefined;
            }
            class VoronoiCells3dDto<T> {
                constructor(shape?: T, seeds?: Base.Point3[], weights?: number[], output?: voronoiCells3dOutputEnum, walls?: boolean, outsideSeeds?: voronoiOutsideSeedsEnum, coincidentSeeds?: voronoiCoincidentSeedsEnum);
                shape: T;
                seeds: Base.Point3[];
                weights?: number[] | undefined;
                output?: voronoiCells3dOutputEnum | undefined;
                walls?: boolean | undefined;
                outsideSeeds?: voronoiOutsideSeedsEnum | undefined;
                coincidentSeeds?: voronoiCoincidentSeedsEnum | undefined;
            }
            class VoronoiDelaunay2dDto<F> {
                constructor(face?: F, seeds?: Base.Point3[], weights?: number[], output?: voronoiDelaunayOutputEnum, outsideSeeds?: voronoiOutsideSeedsEnum, coincidentSeeds?: voronoiCoincidentSeedsEnum);
                face: F;
                seeds: Base.Point3[];
                weights?: number[] | undefined;
                output?: voronoiDelaunayOutputEnum | undefined;
                outsideSeeds?: voronoiOutsideSeedsEnum | undefined;
                coincidentSeeds?: voronoiCoincidentSeedsEnum | undefined;
            }
            class VoronoiPerforateDto<F> {
                constructor(face?: F, seeds?: Base.Point3[], weights?: number[], factors?: number[], shrink?: voronoiShrinkEnum, scale?: number, inset?: number, radius?: number, margin?: number, outsideSeeds?: voronoiOutsideSeedsEnum, coincidentSeeds?: voronoiCoincidentSeedsEnum);
                face: F;
                seeds: Base.Point3[];
                weights?: number[] | undefined;
                factors?: number[] | undefined;
                shrink?: voronoiShrinkEnum | undefined;
                scale?: number | undefined;
                inset?: number | undefined;
                radius?: number | undefined;
                margin?: number | undefined;
                outsideSeeds?: voronoiOutsideSeedsEnum | undefined;
                coincidentSeeds?: voronoiCoincidentSeedsEnum | undefined;
            }
            class VoronoiFrames3dDto<T> {
                constructor(shape?: T, seeds?: Base.Point3[], weights?: number[], sizes?: number[], shrink?: voronoiShrinkEnum, scale?: number, inset?: number, radius?: number, wall?: voronoiWallEnum, thickness?: number, wallInset?: number, walls?: boolean, outsideSeeds?: voronoiOutsideSeedsEnum, coincidentSeeds?: voronoiCoincidentSeedsEnum);
                shape: T;
                seeds: Base.Point3[];
                weights?: number[] | undefined;
                sizes?: number[] | undefined;
                shrink?: voronoiShrinkEnum | undefined;
                scale?: number | undefined;
                inset?: number | undefined;
                radius?: number | undefined;
                wall?: voronoiWallEnum | undefined;
                thickness?: number | undefined;
                wallInset?: number | undefined;
                walls?: boolean | undefined;
                outsideSeeds?: voronoiOutsideSeedsEnum | undefined;
                coincidentSeeds?: voronoiCoincidentSeedsEnum | undefined;
            }
            class VoronoiBeams2dDto<F> {
                constructor(face?: F, seeds?: Base.Point3[], weights?: number[], sizes?: number[], radius?: number, sides?: number, nodeRadius?: number, build?: voronoiBeamBuildEnum, walls?: boolean, outsideSeeds?: voronoiOutsideSeedsEnum, coincidentSeeds?: voronoiCoincidentSeedsEnum);
                face: F;
                seeds: Base.Point3[];
                weights?: number[] | undefined;
                sizes?: number[] | undefined;
                radius?: number | undefined;
                sides?: number | undefined;
                nodeRadius?: number | undefined;
                build?: voronoiBeamBuildEnum | undefined;
                walls?: boolean | undefined;
                outsideSeeds?: voronoiOutsideSeedsEnum | undefined;
                coincidentSeeds?: voronoiCoincidentSeedsEnum | undefined;
            }
            class VoronoiBeams3dDto<T> {
                constructor(shape?: T, seeds?: Base.Point3[], weights?: number[], sizes?: number[], radius?: number, sides?: number, nodeRadius?: number, build?: voronoiBeamBuildEnum, walls?: boolean, outsideSeeds?: voronoiOutsideSeedsEnum, coincidentSeeds?: voronoiCoincidentSeedsEnum);
                shape: T;
                seeds: Base.Point3[];
                weights?: number[] | undefined;
                sizes?: number[] | undefined;
                radius?: number | undefined;
                sides?: number | undefined;
                nodeRadius?: number | undefined;
                build?: voronoiBeamBuildEnum | undefined;
                walls?: boolean | undefined;
                outsideSeeds?: voronoiOutsideSeedsEnum | undefined;
                coincidentSeeds?: voronoiCoincidentSeedsEnum | undefined;
            }
            class VoronoiFoamDto<T> {
                constructor(shape?: T, seeds?: Base.Point3[], weights?: number[], sizes?: number[], shrink?: voronoiShrinkEnum, scale?: number, inset?: number, skin?: number, windows?: voronoiWindowsEnum, windowScale?: number, windowInset?: number, wallWindows?: boolean, outsideSeeds?: voronoiOutsideSeedsEnum, coincidentSeeds?: voronoiCoincidentSeedsEnum);
                shape: T;
                seeds: Base.Point3[];
                weights?: number[] | undefined;
                sizes?: number[] | undefined;
                shrink?: voronoiShrinkEnum | undefined;
                scale?: number | undefined;
                inset?: number | undefined;
                skin?: number | undefined;
                windows?: voronoiWindowsEnum | undefined;
                windowScale?: number | undefined;
                windowInset?: number | undefined;
                wallWindows?: boolean | undefined;
                outsideSeeds?: voronoiOutsideSeedsEnum | undefined;
                coincidentSeeds?: voronoiCoincidentSeedsEnum | undefined;
            }
            class VoronoiCompSolidDto<T> {
                constructor(shape?: T, seeds?: Base.Point3[], weights?: number[], outsideSeeds?: voronoiOutsideSeedsEnum, coincidentSeeds?: voronoiCoincidentSeedsEnum);
                shape: T;
                seeds: Base.Point3[];
                weights?: number[] | undefined;
                outsideSeeds?: voronoiOutsideSeedsEnum | undefined;
                coincidentSeeds?: voronoiCoincidentSeedsEnum | undefined;
            }
            class VoronoiAffectorDto<T> {
                constructor(shape?: T, radius?: number, strength?: number, falloff?: voronoiFalloffEnum, mode?: voronoiAffectorModeEnum);
                shape: T;
                radius?: number | undefined;
                strength?: number | undefined;
                falloff?: voronoiFalloffEnum | undefined;
                mode?: voronoiAffectorModeEnum | undefined;
            }
            class VoronoiFieldDto<T> {
                constructor(points?: Base.Point3[], affectors?: Models.OCCT.VoronoiAffector<T>[], combine?: voronoiCombineEnum, from?: number, to?: number);
                points: Base.Point3[];
                affectors?: Models.OCCT.VoronoiAffector<T>[] | undefined;
                combine?: voronoiCombineEnum | undefined;
                from?: number | undefined;
                to?: number | undefined;
            }
            abstract class VoronoiSeedsSharedDto<T> {
                method?: voronoiSeedMethodEnum | undefined;
                count?: number | undefined;
                spacing?: number | undefined;
                jitter?: number | undefined;
                maxSpacing?: number | undefined;
                minSpacing?: number | undefined;
                relax?: number | undefined;
                seed?: number | undefined;
                fieldResolution?: number | undefined;
                affectors?: Models.OCCT.VoronoiAffector<T>[] | undefined;
                combine?: voronoiCombineEnum | undefined;
            }
            class VoronoiSeeds2dDto<F, T> extends VoronoiSeedsSharedDto<T> {
                constructor(face?: F, method?: voronoiSeedMethodEnum, count?: number, spacing?: number, jitter?: number, maxSpacing?: number, minSpacing?: number, relax?: number, seed?: number, fieldResolution?: number, affectors?: Models.OCCT.VoronoiAffector<T>[], combine?: voronoiCombineEnum);
                face: F;
            }
            class VoronoiSeeds3dDto<T> extends VoronoiSeedsSharedDto<T> {
                constructor(shape?: T, method?: voronoiSeedMethodEnum, count?: number, spacing?: number, jitter?: number, maxSpacing?: number, minSpacing?: number, relax?: number, seed?: number, fieldResolution?: number, affectors?: Models.OCCT.VoronoiAffector<T>[], combine?: voronoiCombineEnum);
                shape: T;
            }
        }
        declare namespace Draw {
            type DrawOptions = DrawOcctShapeOptions | DrawOcctSheetOptions | DrawBasicGeometryOptions | DrawManifoldOrCrossSectionOptions | DrawFrameOptions | DrawRecipeMeshesOptions | DrawOcctDocumentOptions | DrawHatchedSectionOptions;
            interface ShapeWithAppearance {
                shape: Inputs.OCCT.TopoDSShapePointer;
                appearance?: Models.OCCT.DesignBuiltAppearance | undefined;
            }
            type Entity = number[] | Base.Point3 | Base.Line3 | Base.Segment3 | Base.Polyline3 | Base.Frame | Base.VerbCurve | Base.VerbSurface | Inputs.OCCT.TopoDSShapePointer | ShapeWithAppearance | Models.OCCT.DesignBuildResult<Inputs.OCCT.TopoDSShapePointer> | Models.OCCT.DesignSection<Inputs.OCCT.TopoDSShapePointer> | Inputs.OCCT.TDocStdDocumentPointer | Models.OCCT.DocumentAnnotations | Models.OCCT.HatchedSection<Inputs.OCCT.TopoDSShapePointer> | Inputs.OCCT.DecomposedMeshDto | Inputs.Manifold.ManifoldPointer | Inputs.Manifold.CrossSectionPointer | Inputs.Manifold.DecomposedManifoldMeshDto | Inputs.Manifold.RecipeMeshesDto | Inputs.JSCAD.JSCADEntity | Inputs.Tag.TagDto | CustomGeometryDrawable | number[][] | Base.Point3[] | Base.Line3[] | Base.Segment3[] | Base.Polyline3[] | Base.Frame[] | Base.VerbCurve[] | Base.VerbSurface[] | Inputs.OCCT.TopoDSShapePointer[] | ShapeWithAppearance[] | (Inputs.OCCT.TopoDSShapePointer | ShapeWithAppearance)[] | Inputs.OCCT.DecomposedMeshDto[] | Inputs.Manifold.ManifoldPointer[] | Inputs.Manifold.CrossSectionPointer[] | Inputs.Manifold.DecomposedManifoldMeshDto[] | Inputs.JSCAD.JSCADEntity[] | Inputs.Tag.TagDto[];
            interface DrawnTagMeta {
                type: drawingTypes;
                options: DrawOptions | {
                    updatable: boolean;
                };
            }
            interface DrawnTag extends Inputs.Tag.TagDto {
                userData?: DrawnTagMeta | undefined;
            }
            type DrawnTags = DrawnTag[] & {
                userData?: DrawnTagMeta | undefined;
            };
            interface CustomGeometryDrawable {
                readonly type: string;
                readonly name: string;
            }
            type DrawnAny<T> = T | DrawnTag | DrawnTags | undefined;
            type Drawn<E, T> = E extends readonly unknown[] ? ([
                E[number]
            ] extends [
                never
            ] ? undefined : E[number] extends Inputs.Tag.TagDto ? DrawnTags : T) : E extends Inputs.Tag.TagDto ? DrawnTag : T;
            class DrawAny<U, E extends Entity = Entity> {
                constructor(entity?: E, options?: DrawOptions, group?: U);
                entity: E;
                options?: DrawOptions | undefined;
                group?: U | undefined;
            }
            class DrawManifoldOrCrossSectionOptions {
                constructor(faceOpacity?: number, faceMaterial?: Base.Material, faceColour?: Base.Color, crossSectionColour?: Base.Color, crossSectionWidth?: number, crossSectionOpacity?: number, computeNormals?: boolean, drawTwoSided?: boolean, backFaceColour?: Base.Color, backFaceOpacity?: number, minSharpAngle?: number);
                faceOpacity?: number | undefined;
                faceColour?: Base.Color | undefined;
                faceMaterial?: Base.Material | undefined;
                crossSectionColour?: Base.Color | undefined;
                crossSectionWidth?: number | undefined;
                crossSectionOpacity?: number | undefined;
                computeNormals?: boolean | undefined;
                minSharpAngle?: number | undefined;
                drawTwoSided?: boolean | undefined;
                backFaceColour?: Base.Color | undefined;
                backFaceOpacity?: number | undefined;
            }
            class DrawOcctShapeOptions {
                constructor(faceOpacity?: number, edgeOpacity?: number, edgeColour?: Base.Color, faceMaterial?: Base.Material, faceColour?: Base.Color, edgeWidth?: number, drawEdges?: boolean, drawFaces?: boolean, drawVertices?: boolean, vertexColour?: Base.Color, vertexSize?: number, precision?: number, drawEdgeIndexes?: boolean, edgeIndexHeight?: number, edgeIndexColour?: Base.Color, drawFaceIndexes?: boolean, faceIndexHeight?: number, faceIndexColour?: Base.Color, drawTwoSided?: boolean, backFaceColour?: Base.Color, backFaceOpacity?: number, edgeArrowSize?: number, edgeArrowAngle?: number, keepMeshData?: boolean, allowQualityDecrease?: boolean, forceFaceDeflection?: boolean, drawIsoCurves?: boolean, isoCurvesU?: number, isoCurvesV?: number, isoCurvesColour?: Base.Color, surfaceAnalysis?: Inputs.OCCT.surfaceAnalysisEnum, draftDirection?: Base.Vector3, analysisMin?: number, analysisMax?: number, edgeContrast?: number, angularDeflection?: number, relativeDeflection?: boolean, precisionShare?: number, edgeWidthBySize?: boolean, wireColour?: Base.Color);
                faceOpacity?: number | undefined;
                edgeOpacity?: number | undefined;
                edgeColour?: Base.Color | undefined;
                edgeContrast?: number | undefined;
                wireColour?: Base.Color | undefined;
                faceColour?: Base.Color | undefined;
                vertexColour?: Base.Color | undefined;
                faceMaterial?: Base.Material | undefined;
                edgeWidth?: number | undefined;
                edgeWidthBySize?: boolean | undefined;
                vertexSize?: number | undefined;
                drawEdges?: boolean | undefined;
                drawFaces?: boolean | undefined;
                drawVertices?: boolean | undefined;
                precision?: number | undefined;
                angularDeflection?: number | undefined;
                relativeDeflection?: boolean | undefined;
                precisionShare?: number | undefined;
                drawEdgeIndexes?: boolean | undefined;
                edgeIndexHeight?: number | undefined;
                edgeIndexColour?: Base.Color | undefined;
                drawFaceIndexes?: boolean | undefined;
                faceIndexHeight?: number | undefined;
                faceIndexColour?: Base.Color | undefined;
                drawTwoSided?: boolean | undefined;
                backFaceColour?: Base.Color | undefined;
                backFaceOpacity?: number | undefined;
                edgeArrowSize?: number | undefined;
                edgeArrowAngle?: number | undefined;
                keepMeshData?: boolean | undefined;
                allowQualityDecrease?: boolean | undefined;
                forceFaceDeflection?: boolean | undefined;
                drawIsoCurves?: boolean | undefined;
                isoCurvesU?: number | undefined;
                isoCurvesV?: number | undefined;
                isoCurvesColour?: Base.Color | undefined;
                surfaceAnalysis?: Inputs.OCCT.surfaceAnalysisEnum | undefined;
                draftDirection?: Base.Vector3 | undefined;
                analysisMin?: number | undefined;
                analysisMax?: number | undefined;
            }
            class DrawOcctSheetOptions {
                constructor(regionColour?: Base.Color, bendColour?: Base.Color, formedColour?: Base.Color, formColour?: Base.Color, wallColour?: Base.Color, insideColour?: Base.Color, outsideColour?: Base.Color, edgeColour?: Base.Color, edgeWidth?: number, tangentEdgeColour?: Base.Color, drawBendLines?: boolean, bendLineKind?: Inputs.OCCT.sheetMetalBendLineEnum, bendLineColour?: Base.Color, bendLineWidth?: number);
                regionColour?: Base.Color | undefined;
                bendColour?: Base.Color | undefined;
                formedColour?: Base.Color | undefined;
                formColour?: Base.Color | undefined;
                wallColour?: Base.Color | undefined;
                insideColour?: Base.Color | undefined;
                outsideColour?: Base.Color | undefined;
                edgeColour?: Base.Color | undefined;
                edgeWidth?: number | undefined;
                tangentEdgeColour?: Base.Color | undefined;
                drawBendLines?: boolean | undefined;
                bendLineKind?: Inputs.OCCT.sheetMetalBendLineEnum | undefined;
                bendLineColour?: Base.Color | undefined;
                bendLineWidth?: number | undefined;
            }
            class DrawMeshingOptions {
                constructor(precision?: number, angularDeflection?: number, relativeDeflection?: boolean, forceFaceDeflection?: boolean, allowQualityDecrease?: boolean);
                precision?: number | undefined;
                angularDeflection?: number | undefined;
                relativeDeflection?: boolean | undefined;
                forceFaceDeflection?: boolean | undefined;
                allowQualityDecrease?: boolean | undefined;
            }
            class DrawEdgesOptions {
                constructor(edgeColour?: Base.Color, edgeWidth?: number, edgeOpacity?: number);
                edgeColour?: Base.Color | undefined;
                edgeWidth?: number | undefined;
                edgeOpacity?: number | undefined;
            }
            class DrawAnnotationsOptions {
                constructor(annotationsView?: string, annotationColour?: Base.Color, annotationWidth?: number, annotationsFilled?: boolean);
                annotationsView?: string | undefined;
                annotationColour?: Base.Color | undefined;
                annotationWidth?: number | undefined;
                annotationsFilled?: boolean | undefined;
            }
            class DrawOcctDocumentOptions {
                constructor(upAxis?: Base.upAxisConversionEnum, meshing?: DrawMeshingOptions, drawEdges?: boolean, edges?: DrawEdgesOptions, drawAnnotations?: boolean, annotations?: DrawAnnotationsOptions);
                upAxis?: Base.upAxisConversionEnum | undefined;
                meshing?: DrawMeshingOptions | undefined;
                drawEdges?: boolean | undefined;
                edges?: DrawEdgesOptions | undefined;
                drawAnnotations?: boolean | undefined;
                annotations?: DrawAnnotationsOptions | undefined;
            }
            class DrawHatchedSectionOptions {
                constructor(precision?: number, faceColour?: Base.Color, drawEdges?: boolean, edges?: DrawEdgesOptions, hatchColour?: Base.Color, hatchWidth?: number);
                precision?: number | undefined;
                faceColour?: Base.Color | undefined;
                drawEdges?: boolean | undefined;
                edges?: DrawEdgesOptions | undefined;
                hatchColour?: Base.Color | undefined;
                hatchWidth?: number | undefined;
            }
            class DrawBasicGeometryOptions {
                constructor(colours?: string | string[], size?: number, opacity?: number, updatable?: boolean, hidden?: boolean, drawTwoSided?: boolean, backFaceColour?: Base.Color, backFaceOpacity?: number, colorMapStrategy?: Base.colorMapStrategyEnum, arrowSize?: number, arrowAngle?: number);
                colours?: string | string[] | undefined;
                colorMapStrategy?: Base.colorMapStrategyEnum | undefined;
                size?: number | undefined;
                opacity?: number | undefined;
                updatable?: boolean | undefined;
                hidden?: boolean | undefined;
                drawTwoSided?: boolean | undefined;
                backFaceColour?: Base.Color | undefined;
                backFaceOpacity?: number | undefined;
                arrowSize?: number | undefined;
                arrowAngle?: number | undefined;
            }
            enum samplingModeEnum {
                nearest = "nearest",
                bilinear = "bilinear",
                trilinear = "trilinear"
            }
            class GenericTextureDto {
                constructor(url?: string, name?: string, uScale?: number, vScale?: number, uOffset?: number, vOffset?: number, wAng?: number, invertY?: boolean, invertZ?: boolean, samplingMode?: samplingModeEnum);
                url: string;
                name?: string | undefined;
                uScale?: number | undefined;
                vScale?: number | undefined;
                uOffset?: number | undefined;
                vOffset?: number | undefined;
                wAng?: number | undefined;
                invertY?: boolean | undefined;
                invertZ?: boolean | undefined;
                samplingMode?: samplingModeEnum | undefined;
            }
            enum alphaModeEnum {
                opaque = "opaque",
                mask = "mask",
                blend = "blend"
            }
            class GenericPBRMaterialDto {
                constructor(name?: string, baseColor?: Base.Color, metallic?: number, roughness?: number, alpha?: number, emissiveColor?: Base.Color, emissiveIntensity?: number, zOffset?: number, zOffsetUnits?: number, baseColorTexture?: Base.Texture, metallicRoughnessTexture?: Base.Texture, normalTexture?: Base.Texture, emissiveTexture?: Base.Texture, occlusionTexture?: Base.Texture, alphaMode?: alphaModeEnum, alphaCutoff?: number, doubleSided?: boolean, wireframe?: boolean, unlit?: boolean);
                name?: string | undefined;
                baseColor?: Base.Color | undefined;
                metallic?: number | undefined;
                roughness?: number | undefined;
                alpha?: number | undefined;
                emissiveColor?: Base.Color | undefined;
                emissiveIntensity?: number | undefined;
                zOffset?: number | undefined;
                zOffsetUnits?: number | undefined;
                baseColorTexture?: Base.Texture | undefined;
                metallicRoughnessTexture?: Base.Texture | undefined;
                normalTexture?: Base.Texture | undefined;
                emissiveTexture?: Base.Texture | undefined;
                occlusionTexture?: Base.Texture | undefined;
                alphaMode?: alphaModeEnum | undefined;
                alphaCutoff?: number | undefined;
                doubleSided?: boolean | undefined;
                wireframe?: boolean | undefined;
                unlit?: boolean | undefined;
            }
            class DrawFrameOptions {
                constructor(size?: number, colorX?: Base.Color, colorY?: Base.Color, colorZ?: Base.Color, drawPlane?: boolean, colorPlane?: Base.Color, lineWidth?: number, updatable?: boolean);
                size?: number | undefined;
                colorX?: Base.Color | undefined;
                colorY?: Base.Color | undefined;
                colorZ?: Base.Color | undefined;
                drawPlane?: boolean | undefined;
                colorPlane?: Base.Color | undefined;
                lineWidth?: number | undefined;
                updatable?: boolean | undefined;
            }
            class DrawRecipeMeshesOptions {
                constructor(elementKey?: string, instancing?: boolean, minInstances?: number, maxBatchVertices?: number, defaultColour?: Base.Color, defaultOpacity?: number, metallic?: number, roughness?: number);
                elementKey?: string | undefined;
                instancing?: boolean | undefined;
                minInstances?: number | undefined;
                maxBatchVertices?: number | undefined;
                defaultColour?: Base.Color | undefined;
                defaultOpacity?: number | undefined;
                metallic?: number | undefined;
                roughness?: number | undefined;
            }
            class RecipeElementsVisibilityDto<T> {
                constructor(drawn?: T, keys?: string[], visible?: boolean);
                drawn: T;
                keys: string[];
                visible?: boolean | undefined;
            }
            class RecipeElementsColourDto<T> {
                constructor(drawn?: T, keys?: string[], colour?: Base.Color, opacity?: number);
                drawn: T;
                keys: string[];
                colour?: Base.Color | undefined;
                opacity?: number | undefined;
            }
            class RecipeElementPickDto<T, M> {
                constructor(drawn?: T, mesh?: M, triangle?: number, instance?: number);
                drawn: T;
                mesh: M;
                triangle?: number | undefined;
                instance?: number | undefined;
            }
            enum drawingTypes {
                point = "point",
                points = "points",
                line = "line",
                lines = "lines",
                node = "node",
                nodes = "nodes",
                polyline = "polyline",
                polylines = "polylines",
                frame = "frame",
                frames = "frames",
                verbCurve = "verbCurve",
                verbCurves = "verbCurves",
                verbSurface = "verbSurface",
                verbSurfaces = "verbSurfaces",
                jscadMesh = "jscadMesh",
                jscadMeshes = "jscadMeshes",
                jscadPath = "jscadPath",
                jscadPaths = "jscadPaths",
                occt = "occt",
                occtShapes = "occtShapes",
                manifold = "manifold",
                recipeMeshes = "recipeMeshes",
                tag = "tag",
                tags = "tags",
                occtDocument = "occtDocument",
                occtAnnotations = "occtAnnotations",
                occtHatchedSection = "occtHatchedSection"
            }
        }
        interface OrbitCameraInstance {
            autoRender: boolean;
            distanceMax: number;
            distanceMin: number;
            pitchAngleMax: number;
            pitchAngleMin: number;
            inertiaFactor: number;
            enableDamping: boolean;
            dampingFactor: number;
            focusObject: THREEJS.Object3D | null;
            frameOnStart: boolean;
            distance: number;
            pitch: number;
            yaw: number;
            pivotPoint: THREEJS.Vector3;
            focus(focusObject: THREEJS.Object3D, padding?: number): void;
            resetAndLookAtPoint(resetPoint: THREEJS.Vector3, lookAtPoint: THREEJS.Vector3): void;
            resetAndLookAtObject(resetPoint: THREEJS.Vector3, object: THREEJS.Object3D): void;
            reset(yaw: number, pitch: number, distance: number): void;
            update(dt: number): void;
            initializePivotPoint(point: THREEJS.Vector3): void;
        }
        interface InputHandler {
            destroy(): void;
        }
        interface OrbitCameraController {
            orbitCamera: OrbitCameraInstance;
            camera: THREEJS.PerspectiveCamera;
            mouseInput: InputHandler | null;
            touchInput: InputHandler | null;
            keyboardInput: InputHandler | null;
            update: (dt: number) => void;
            destroy: () => void;
        }
        declare namespace ThreeJSCamera {
            class OrbitCameraDto {
                constructor(distance?: number, pitch?: number, yaw?: number, distanceMin?: number, distanceMax?: number, pitchAngleMin?: number, pitchAngleMax?: number, orbitSensitivity?: number, distanceSensitivity?: number, panSensitivity?: number, inertiaFactor?: number, autoRender?: boolean, frameOnStart?: boolean, enableDamping?: boolean, dampingFactor?: number);
                pivotPoint?: Base.Point3 | undefined;
                distance?: number | undefined;
                pitch?: number | undefined;
                yaw?: number | undefined;
                distanceMin?: number | undefined;
                distanceMax?: number | undefined;
                pitchAngleMin?: number | undefined;
                pitchAngleMax?: number | undefined;
                orbitSensitivity?: number | undefined;
                distanceSensitivity?: number | undefined;
                panSensitivity?: number | undefined;
                inertiaFactor?: number | undefined;
                autoRender?: boolean | undefined;
                frameOnStart?: boolean | undefined;
                enableDamping?: boolean | undefined;
                dampingFactor?: number | undefined;
                focusObject?: THREEJS.Object3D | undefined;
                domElement?: HTMLElement | undefined;
            }
            class CameraDto {
                constructor(camera?: THREEJS.PerspectiveCamera | THREEJS.OrthographicCamera);
                camera: THREEJS.PerspectiveCamera | THREEJS.OrthographicCamera;
            }
            class PositionDto {
                constructor(camera?: THREEJS.PerspectiveCamera | THREEJS.OrthographicCamera, position?: Base.Point3);
                camera: THREEJS.PerspectiveCamera | THREEJS.OrthographicCamera;
                position?: Base.Point3 | undefined;
            }
            class PivotPointDto {
                constructor(orbitCamera?: OrbitCameraController, pivotPoint?: Base.Point3);
                orbitCamera: OrbitCameraController;
                pivotPoint?: Base.Point3 | undefined;
            }
            class FocusObjectDto {
                constructor(orbitCamera?: OrbitCameraController, object?: THREEJS.Object3D, padding?: number);
                orbitCamera: OrbitCameraController;
                object: THREEJS.Object3D;
                padding?: number | undefined;
            }
            class ResetCameraDto {
                constructor(orbitCamera?: OrbitCameraController, yaw?: number, pitch?: number, distance?: number);
                orbitCamera: OrbitCameraController;
                yaw?: number | undefined;
                pitch?: number | undefined;
                distance?: number | undefined;
            }
            class OrbitCameraControllerDto {
                constructor(orbitCamera?: OrbitCameraController);
                orbitCamera: OrbitCameraController;
            }
            class SetDistanceLimitsDto {
                constructor(orbitCamera?: OrbitCameraController, min?: number, max?: number);
                orbitCamera: OrbitCameraController;
                min?: number | undefined;
                max?: number | undefined;
            }
            class SetPitchLimitsDto {
                constructor(orbitCamera?: OrbitCameraController, min?: number, max?: number);
                orbitCamera: OrbitCameraController;
                min?: number | undefined;
                max?: number | undefined;
            }
        }
        interface InitThreeJSResult {
            scene: THREEJS.Scene;
            renderer: THREEJS.WebGLRenderer;
            hemisphereLight: THREEJS.HemisphereLight;
            directionalLight: THREEJS.DirectionalLight;
            ground: THREEJS.Mesh | null;
            orbitCamera: OrbitCameraController | null;
            startAnimationLoop: (onRender?: (deltaTime: number) => void) => void;
            dispose: () => void;
        }
        declare namespace ThreeJSScene {
            class InitThreeJSDto {
                constructor(canvasId?: string, sceneSize?: number, backgroundColor?: string, enableShadows?: boolean, enableGround?: boolean, groundCenter?: Base.Point3, groundScaleFactor?: number, groundColor?: string, groundOpacity?: number, hemisphereLightSkyColor?: string, hemisphereLightGroundColor?: string, hemisphereLightIntensity?: number, directionalLightColor?: string, directionalLightIntensity?: number, shadowMapSize?: number);
                canvasId?: string | undefined;
                sceneSize?: number | undefined;
                backgroundColor?: string | undefined;
                enableShadows?: boolean | undefined;
                enableGround?: boolean | undefined;
                groundCenter?: Base.Point3 | undefined;
                groundScaleFactor?: number | undefined;
                groundColor?: string | undefined;
                groundOpacity?: number | undefined;
                hemisphereLightSkyColor?: string | undefined;
                hemisphereLightGroundColor?: string | undefined;
                hemisphereLightIntensity?: number | undefined;
                directionalLightColor?: string | undefined;
                directionalLightIntensity?: number | undefined;
                shadowMapSize?: number | undefined;
                enableOrbitCamera?: boolean | undefined;
                orbitCameraOptions?: ThreeJSCamera.OrbitCameraDto | undefined;
            }
        }
        declare namespace Color {
            class ChannelDto {
                constructor(channel?: number);
                channel?: number | undefined;
            }
            class HexDto {
                constructor(color?: Base.Color);
                color?: Base.Color | undefined;
            }
            class HexAlphaDto {
                constructor(color?: Base.Color, alpha?: number);
                color?: Base.Color | undefined;
                alpha?: number | undefined;
            }
            class HslDto {
                constructor(hue?: number, saturation?: number, lightness?: number);
                hue?: number | undefined;
                saturation?: number | undefined;
                lightness?: number | undefined;
            }
            class Rgb255Dto {
                constructor(colorRgb?: Base.ColorRGB);
                colorRgb?: Base.ColorRGB | undefined;
            }
            class Rgb1Dto {
                constructor(colorRgb?: Base.ColorRGB);
                colorRgb?: Base.ColorRGB | undefined;
            }
            class Rgba255Dto {
                constructor(colorRgba?: Base.ColorRGBA);
                colorRgba?: Base.ColorRGBA | undefined;
            }
            class Rgba1Dto {
                constructor(colorRgba?: Base.ColorRGBA);
                colorRgba?: Base.ColorRGBA | undefined;
            }
            class RgbAttomic255Dto {
                constructor(r?: number, g?: number, b?: number);
                r?: number | undefined;
                g?: number | undefined;
                b?: number | undefined;
            }
            class RgbaAttomic255Dto {
                constructor(r?: number, g?: number, b?: number, a?: number);
                r: number;
                g: number;
                b: number;
                a: number;
            }
            class RgbAttomic1Dto {
                constructor(r?: number, g?: number, b?: number);
                r?: number | undefined;
                g?: number | undefined;
                b?: number | undefined;
            }
            class RgbaAttomic1Dto {
                constructor(r?: number, g?: number, b?: number, a?: number);
                r: number;
                g: number;
                b: number;
                a: number;
            }
            class InvertHexDto {
                constructor(color?: Base.Color);
                color?: Base.Color | undefined;
                blackAndWhite?: boolean | undefined;
            }
            class HexDtoMapped {
                constructor(color?: Base.Color, from?: number, to?: number);
                color?: Base.Color | undefined;
                from?: number | undefined;
                to?: number | undefined;
            }
            class RGBObjectMaxDto {
                constructor(rgb?: Base.ColorRGB, max?: number);
                rgb: Base.ColorRGB;
                min?: number | undefined;
                max?: number | undefined;
            }
            class RGBMinMaxDto {
                constructor(r?: number, g?: number, b?: number, min?: number, max?: number);
                r?: number | undefined;
                g?: number | undefined;
                b?: number | undefined;
                min?: number | undefined;
                max?: number | undefined;
            }
            class RGBObjectDto {
                constructor(rgb?: Base.ColorRGB);
                rgb: Base.ColorRGB;
            }
        }
        declare namespace Dates {
            class DateDto {
                constructor(date?: Date);
                date: Date;
            }
            class DateStringDto {
                constructor(dateString?: string);
                dateString: string;
            }
            class DateSecondsDto {
                constructor(date?: Date, seconds?: number);
                date: Date;
                seconds?: number | undefined;
            }
            class DateDayDto {
                constructor(date?: Date, day?: number);
                date: Date;
                day?: number | undefined;
            }
            class DateYearDto {
                constructor(date?: Date, year?: number);
                date: Date;
                year?: number | undefined;
            }
            class DateMonthDto {
                constructor(date?: Date, month?: number);
                date: Date;
                month?: number | undefined;
            }
            class DateHoursDto {
                constructor(date?: Date, hours?: number);
                date: Date;
                hours?: number | undefined;
            }
            class DateMinutesDto {
                constructor(date?: Date, minutes?: number);
                date: Date;
                minutes?: number | undefined;
            }
            class DateMillisecondsDto {
                constructor(date?: Date, milliseconds?: number);
                date: Date;
                milliseconds?: number | undefined;
            }
            class DateTimeDto {
                constructor(date?: Date, time?: number);
                date: Date;
                time?: number | undefined;
            }
            class CreateFromUnixTimeStampDto {
                constructor(unixTimeStamp?: number);
                unixTimeStamp?: number | undefined;
            }
            class CreateDateDto {
                constructor(year?: number, month?: number, day?: number, hours?: number, minutes?: number, seconds?: number, milliseconds?: number);
                year?: number | undefined;
                month?: number | undefined;
                day?: number | undefined;
                hours?: number | undefined;
                minutes?: number | undefined;
                seconds?: number | undefined;
                milliseconds?: number | undefined;
            }
        }
        declare namespace Engineering {
            enum isoThreadSizeEnum {
                m1_6 = "M1.6",
                m2 = "M2",
                m2_5 = "M2.5",
                m3 = "M3",
                m4 = "M4",
                m5 = "M5",
                m6 = "M6",
                m8 = "M8",
                m10 = "M10",
                m12 = "M12",
                m14 = "M14",
                m16 = "M16",
                m20 = "M20",
                m24 = "M24"
            }
            enum clearanceFitEnum {
                close = "close",
                normal = "normal",
                loose = "loose"
            }
            enum isoSetScrewPointEnum {
                flat = "flat",
                cone = "cone",
                dog = "dog",
                cup = "cup"
            }
            enum ansiThreadSizeEnum {
                n0 = "#0",
                n1 = "#1",
                n2 = "#2",
                n3 = "#3",
                n4 = "#4",
                n5 = "#5",
                n6 = "#6",
                n8 = "#8",
                n10 = "#10",
                n12 = "#12",
                in1_4 = "1/4",
                in5_16 = "5/16",
                in3_8 = "3/8",
                in7_16 = "7/16",
                in1_2 = "1/2",
                in9_16 = "9/16",
                in5_8 = "5/8",
                in3_4 = "3/4",
                in7_8 = "7/8",
                in1 = "1"
            }
            enum ansiThreadSeriesEnum {
                unc = "UNC",
                unf = "UNF"
            }
            enum ansiSetScrewPointEnum {
                cup = "cup",
                flat = "flat",
                cone = "cone",
                oval = "oval",
                halfDog = "halfDog"
            }
            enum ansiWasherSeriesEnum {
                narrow = "narrow",
                wide = "wide"
            }
            enum ansiBallBearingEnum {
                r1_4 = "R1-4",
                r1_5 = "R1-5",
                r133 = "R133",
                r144 = "R144",
                r155 = "R155",
                r156 = "R156",
                r166 = "R166",
                r168 = "R168",
                r188 = "R188",
                r1810 = "R1810",
                r2 = "R2",
                r2_5 = "R2-5",
                r2_6 = "R2-6",
                r3 = "R3",
                r4 = "R4",
                r4a = "R4A",
                r6 = "R6",
                r8 = "R8",
                r10 = "R10",
                r12 = "R12",
                r14 = "R14",
                r16 = "R16",
                r18 = "R18",
                r20 = "R20"
            }
            enum ansiSplinePitchEnum {
                p2_5_5 = "2.5/5",
                p3_6 = "3/6",
                p4_8 = "4/8",
                p5_10 = "5/10",
                p6_12 = "6/12",
                p8_16 = "8/16",
                p10_20 = "10/20",
                p12_24 = "12/24",
                p16_32 = "16/32",
                p20_40 = "20/40",
                p24_48 = "24/48",
                p32_64 = "32/64"
            }
            enum keyStandardEnum {
                din = "din",
                ansi = "ansi"
            }
            enum retainingRingKindEnum {
                shaft = "shaft",
                bore = "bore"
            }
            enum knurlPatternEnum {
                straight = "straight",
                left = "left",
                right = "right",
                diamond = "diamond"
            }
            enum isoBallBearingEnum {
                b623 = "623",
                b624 = "624",
                b625 = "625",
                b626 = "626",
                b608 = "608",
                b609 = "609",
                b6000 = "6000",
                b6001 = "6001",
                b6002 = "6002",
                b6003 = "6003",
                b6004 = "6004",
                b6005 = "6005",
                b6006 = "6006",
                b6007 = "6007",
                b6008 = "6008",
                b6009 = "6009",
                b6010 = "6010",
                b6200 = "6200",
                b6201 = "6201",
                b6202 = "6202",
                b6203 = "6203",
                b6204 = "6204",
                b6205 = "6205",
                b6206 = "6206",
                b6207 = "6207",
                b6208 = "6208",
                b6209 = "6209",
                b6210 = "6210"
            }
            enum bendDirectionEnum {
                up = "up",
                down = "down"
            }
            enum flangeLengthReferenceEnum {
                outerSharp = "outerSharp",
                innerSharp = "innerSharp",
                tangent = "tangent"
            }
            enum flangePositionEnum {
                materialInside = "materialInside",
                materialOutside = "materialOutside",
                bendOutside = "bendOutside"
            }
            enum hemStyleEnum {
                closed = "closed",
                open = "open",
                teardrop = "teardrop",
                rolled = "rolled",
                double = "double"
            }
            enum hemPositionEnum {
                inside = "inside",
                outside = "outside"
            }
            enum foldPositionEnum {
                centerline = "centerline",
                bendOutside = "bendOutside"
            }
            abstract class SpurGearSharedDto {
                module?: number | undefined;
                teeth?: number | undefined;
                pressureAngle?: number | undefined;
                profileShift?: number | undefined;
                backlash?: number | undefined;
                addendum?: number | undefined;
                dedendum?: number | undefined;
                rootFillet?: number | undefined;
            }
            class SpurGearSizesDto extends SpurGearSharedDto {
                constructor(module?: number, teeth?: number, pressureAngle?: number, profileShift?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number);
            }
            class SpurGearOutlineDto extends SpurGearSharedDto {
                constructor(rotation?: number, segments?: number, module?: number, teeth?: number, pressureAngle?: number, profileShift?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number);
                rotation?: number | undefined;
                segments?: number | undefined;
            }
            abstract class RingGearSharedDto {
                module?: number | undefined;
                teeth?: number | undefined;
                pressureAngle?: number | undefined;
                backlash?: number | undefined;
                addendum?: number | undefined;
                dedendum?: number | undefined;
                rootFillet?: number | undefined;
            }
            class RingGearSizesDto extends RingGearSharedDto {
                constructor(module?: number, teeth?: number, pressureAngle?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number);
            }
            class RingGearOutlineDto extends RingGearSharedDto {
                constructor(rotation?: number, segments?: number, module?: number, teeth?: number, pressureAngle?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number);
                rotation?: number | undefined;
                segments?: number | undefined;
            }
            abstract class RackSharedDto {
                module?: number | undefined;
                teeth?: number | undefined;
                pressureAngle?: number | undefined;
                backlash?: number | undefined;
                addendum?: number | undefined;
                dedendum?: number | undefined;
                rootFillet?: number | undefined;
                height?: number | undefined;
            }
            class RackSizesDto extends RackSharedDto {
                constructor(module?: number, teeth?: number, pressureAngle?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number, height?: number);
            }
            class RackOutlineDto extends RackSharedDto {
                constructor(segments?: number, module?: number, teeth?: number, pressureAngle?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number, height?: number);
                segments?: number | undefined;
            }
            abstract class HelicalGearSharedDto {
                module?: number | undefined;
                teeth?: number | undefined;
                helixAngle?: number | undefined;
                pressureAngle?: number | undefined;
                profileShift?: number | undefined;
                backlash?: number | undefined;
                addendum?: number | undefined;
                dedendum?: number | undefined;
                rootFillet?: number | undefined;
            }
            class HelicalGearSizesDto extends HelicalGearSharedDto {
                constructor(module?: number, teeth?: number, helixAngle?: number, pressureAngle?: number, profileShift?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number);
            }
            class HelicalGearOutlineDto extends HelicalGearSharedDto {
                constructor(rotation?: number, segments?: number, module?: number, teeth?: number, helixAngle?: number, pressureAngle?: number, profileShift?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number);
                rotation?: number | undefined;
                segments?: number | undefined;
            }
            abstract class BevelGearSharedDto {
                module?: number | undefined;
                teeth?: number | undefined;
                mateTeeth?: number | undefined;
                shaftAngle?: number | undefined;
                pressureAngle?: number | undefined;
                backlash?: number | undefined;
                addendum?: number | undefined;
                dedendum?: number | undefined;
                rootFillet?: number | undefined;
            }
            class BevelGearSizesDto extends BevelGearSharedDto {
                constructor(module?: number, teeth?: number, mateTeeth?: number, shaftAngle?: number, pressureAngle?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number);
            }
            class BevelGearOutlineDto extends BevelGearSharedDto {
                constructor(rotation?: number, segments?: number, module?: number, teeth?: number, mateTeeth?: number, shaftAngle?: number, pressureAngle?: number, backlash?: number, addendum?: number, dedendum?: number, rootFillet?: number);
                rotation?: number | undefined;
                segments?: number | undefined;
            }
            class GearPairDto {
                constructor(module?: number, teethA?: number, teethB?: number, pressureAngle?: number, profileShiftA?: number, profileShiftB?: number, addendum?: number, dedendum?: number);
                module?: number | undefined;
                teethA?: number | undefined;
                teethB?: number | undefined;
                pressureAngle?: number | undefined;
                profileShiftA?: number | undefined;
                profileShiftB?: number | undefined;
                addendum?: number | undefined;
                dedendum?: number | undefined;
            }
            class InternalGearPairDto {
                constructor(module?: number, pinionTeeth?: number, ringTeeth?: number, pressureAngle?: number, addendum?: number);
                module?: number | undefined;
                pinionTeeth?: number | undefined;
                ringTeeth?: number | undefined;
                pressureAngle?: number | undefined;
                addendum?: number | undefined;
            }
            class PlanetarySetDto {
                constructor(module?: number, sunTeeth?: number, planetTeeth?: number, planets?: number, pressureAngle?: number, addendum?: number);
                module?: number | undefined;
                sunTeeth?: number | undefined;
                planetTeeth?: number | undefined;
                planets?: number | undefined;
                pressureAngle?: number | undefined;
                addendum?: number | undefined;
            }
            class ModuleFromDiametralPitchDto {
                constructor(diametralPitch?: number, unit?: Base.unitOfLengthEnum);
                diametralPitch?: number | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            abstract class IsoSizeSharedDto {
                size?: isoThreadSizeEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class IsoSizeDto extends IsoSizeSharedDto {
                constructor(size?: isoThreadSizeEnum, unit?: Base.unitOfLengthEnum);
            }
            class IsoThreadDto extends IsoSizeSharedDto {
                constructor(size?: isoThreadSizeEnum, pitch?: number, unit?: Base.unitOfLengthEnum);
                pitch?: number | undefined;
            }
            class IsoClearanceHoleDto extends IsoSizeSharedDto {
                constructor(size?: isoThreadSizeEnum, fit?: clearanceFitEnum, unit?: Base.unitOfLengthEnum);
                fit?: clearanceFitEnum | undefined;
            }
            class IsoHexBoltSizesDto extends IsoSizeSharedDto {
                constructor(size?: isoThreadSizeEnum, length?: number, unit?: Base.unitOfLengthEnum);
                length?: number | undefined;
            }
            class IsoFlangeBoltSizesDto {
                constructor(size?: isoThreadSizeEnum, length?: number, unit?: Base.unitOfLengthEnum);
                length?: number | undefined;
                size?: isoThreadSizeEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class IsoFlangeNutSizesDto {
                constructor(size?: isoThreadSizeEnum, unit?: Base.unitOfLengthEnum);
                size?: isoThreadSizeEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class IsoSetScrewSizesDto extends IsoSizeSharedDto {
                constructor(size?: isoThreadSizeEnum, point?: isoSetScrewPointEnum, length?: number, unit?: Base.unitOfLengthEnum);
                point?: isoSetScrewPointEnum | undefined;
                length?: number | undefined;
            }
            abstract class AnsiSizeSharedDto {
                size?: ansiThreadSizeEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class AnsiSizeDto extends AnsiSizeSharedDto {
                constructor(size?: ansiThreadSizeEnum, unit?: Base.unitOfLengthEnum);
            }
            class AnsiThreadDto extends AnsiSizeSharedDto {
                constructor(size?: ansiThreadSizeEnum, series?: ansiThreadSeriesEnum, threadsPerInch?: number, unit?: Base.unitOfLengthEnum);
                series?: ansiThreadSeriesEnum | undefined;
                threadsPerInch?: number | undefined;
            }
            class AnsiClearanceHoleDto extends AnsiSizeSharedDto {
                constructor(size?: ansiThreadSizeEnum, fit?: clearanceFitEnum, unit?: Base.unitOfLengthEnum);
                fit?: clearanceFitEnum | undefined;
            }
            class AnsiHexBoltSizesDto extends AnsiSizeSharedDto {
                constructor(size?: ansiThreadSizeEnum, length?: number, unit?: Base.unitOfLengthEnum);
                length?: number | undefined;
            }
            class AnsiFlangeBoltSizesDto extends AnsiSizeSharedDto {
                constructor(size?: ansiThreadSizeEnum, length?: number, unit?: Base.unitOfLengthEnum);
                length?: number | undefined;
            }
            class AnsiWasherSizesDto extends AnsiSizeSharedDto {
                constructor(size?: ansiThreadSizeEnum, series?: ansiWasherSeriesEnum, unit?: Base.unitOfLengthEnum);
                series?: ansiWasherSeriesEnum | undefined;
            }
            class AnsiSetScrewSizesDto extends AnsiSizeSharedDto {
                constructor(size?: ansiThreadSizeEnum, point?: ansiSetScrewPointEnum, series?: ansiThreadSeriesEnum, length?: number, unit?: Base.unitOfLengthEnum);
                point?: ansiSetScrewPointEnum | undefined;
                series?: ansiThreadSeriesEnum | undefined;
                length?: number | undefined;
            }
            class IsoBallBearingSizesDto {
                constructor(designation?: isoBallBearingEnum, unit?: Base.unitOfLengthEnum);
                designation?: isoBallBearingEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class AnsiBallBearingSizesDto {
                constructor(designation?: ansiBallBearingEnum, shields?: boolean, unit?: Base.unitOfLengthEnum);
                designation?: ansiBallBearingEnum | undefined;
                shields?: boolean | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class DinParallelKeySizesDto {
                constructor(shaftDiameter?: number, unit?: Base.unitOfLengthEnum);
                shaftDiameter?: number | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class AnsiParallelKeySizesDto {
                constructor(shaftDiameter?: number, unit?: Base.unitOfLengthEnum);
                shaftDiameter?: number | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class DinRetainingRingDiametersDto {
                constructor(kind?: retainingRingKindEnum, unit?: Base.unitOfLengthEnum);
                kind?: retainingRingKindEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class DinRetainingRingSizesDto {
                constructor(kind?: retainingRingKindEnum, diameter?: number, unit?: Base.unitOfLengthEnum);
                kind?: retainingRingKindEnum | undefined;
                diameter?: number | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class AnsiRetainingRingDiametersDto {
                constructor(kind?: retainingRingKindEnum, unit?: Base.unitOfLengthEnum);
                kind?: retainingRingKindEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class AnsiRetainingRingSizesDto {
                constructor(kind?: retainingRingKindEnum, diameter?: number, unit?: Base.unitOfLengthEnum);
                kind?: retainingRingKindEnum | undefined;
                diameter?: number | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class DinInvoluteSplineSizesDto {
                constructor(referenceDiameter?: number, module?: number, unit?: Base.unitOfLengthEnum);
                referenceDiameter?: number | undefined;
                module?: number | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class AnsiInvoluteSplineSizesDto {
                constructor(teeth?: number, pitch?: ansiSplinePitchEnum, unit?: Base.unitOfLengthEnum);
                teeth?: number | undefined;
                pitch?: ansiSplinePitchEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class AnsiKnurlSizesDto {
                constructor(diameter?: number, diametralPitch?: number, pattern?: knurlPatternEnum, unit?: Base.unitOfLengthEnum);
                diameter?: number | undefined;
                diametralPitch?: number | undefined;
                pattern?: knurlPatternEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class DinKnurlSizesDto {
                constructor(diameter?: number, pitch?: number, pattern?: knurlPatternEnum, unit?: Base.unitOfLengthEnum);
                diameter?: number | undefined;
                pitch?: number | undefined;
                pattern?: knurlPatternEnum | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class CompressionSpringPathDto {
                constructor(wireDiameter?: number, diameter?: number, activeCoils?: number, length?: number);
                wireDiameter?: number | undefined;
                diameter?: number | undefined;
                activeCoils?: number | undefined;
                length?: number | undefined;
            }
            class BendSizesDto {
                constructor(thickness?: number, innerRadius?: number, angle?: number, kFactor?: number);
                thickness?: number | undefined;
                innerRadius?: number | undefined;
                angle?: number | undefined;
                kFactor?: number | undefined;
            }
            class KFactorOfAllowanceDto {
                constructor(thickness?: number, innerRadius?: number, angle?: number, allowance?: number);
                thickness?: number | undefined;
                innerRadius?: number | undefined;
                angle?: number | undefined;
                allowance?: number | undefined;
            }
            class KFactorOfDeductionDto {
                constructor(thickness?: number, innerRadius?: number, angle?: number, deduction?: number);
                thickness?: number | undefined;
                innerRadius?: number | undefined;
                angle?: number | undefined;
                deduction?: number | undefined;
            }
            class JogRiseDto {
                constructor(thickness?: number, innerRadius?: number, angle?: number);
                thickness?: number | undefined;
                innerRadius?: number | undefined;
                angle?: number | undefined;
            }
            class FlangeSectionSegmentDto {
                constructor(angle?: number, length?: number, bendRadius?: number);
                angle?: number | undefined;
                length?: number | undefined;
                bendRadius?: number | undefined;
            }
            class FlangeSectionDto {
                constructor(thickness?: number, innerRadius?: number, angle?: number, direction?: bendDirectionEnum, length?: number, lengthReference?: flangeLengthReferenceEnum, position?: flangePositionEnum, profile?: FlangeSectionSegmentDto[], bendSegments?: number);
                thickness?: number | undefined;
                innerRadius?: number | undefined;
                angle?: number | undefined;
                direction?: bendDirectionEnum | undefined;
                length?: number | undefined;
                lengthReference?: flangeLengthReferenceEnum | undefined;
                position?: flangePositionEnum | undefined;
                profile?: FlangeSectionSegmentDto[] | undefined;
                bendSegments?: number | undefined;
            }
            class HemSectionDto {
                constructor(thickness?: number, style?: hemStyleEnum, direction?: bendDirectionEnum, position?: hemPositionEnum, length?: number, gap?: number, radius?: number, angle?: number, bendSegments?: number);
                thickness?: number | undefined;
                style?: hemStyleEnum | undefined;
                direction?: bendDirectionEnum | undefined;
                position?: hemPositionEnum | undefined;
                length?: number | undefined;
                gap?: number | undefined;
                radius?: number | undefined;
                angle?: number | undefined;
                bendSegments?: number | undefined;
            }
            class FoldSectionDto {
                constructor(thickness?: number, innerRadius?: number, angle?: number, kFactor?: number, direction?: bendDirectionEnum, position?: foldPositionEnum, offset?: number, bendSegments?: number);
                thickness?: number | undefined;
                innerRadius?: number | undefined;
                angle?: number | undefined;
                kFactor?: number | undefined;
                direction?: bendDirectionEnum | undefined;
                position?: foldPositionEnum | undefined;
                offset?: number | undefined;
                bendSegments?: number | undefined;
            }
            class DinKFactorDto {
                constructor(thickness?: number, innerRadius?: number);
                thickness?: number | undefined;
                innerRadius?: number | undefined;
            }
            class DinKFactorOfCompensationDto {
                constructor(thickness?: number, innerRadius?: number, openingAngle?: number, compensation?: number);
                thickness?: number | undefined;
                innerRadius?: number | undefined;
                openingAngle?: number | undefined;
                compensation?: number | undefined;
            }
            class DinFlangeLengthDto {
                constructor(thickness?: number, innerRadius?: number, openingAngle?: number, length?: number, lengthReference?: flangeLengthReferenceEnum);
                thickness?: number | undefined;
                innerRadius?: number | undefined;
                openingAngle?: number | undefined;
                length?: number | undefined;
                lengthReference?: flangeLengthReferenceEnum | undefined;
            }
        }
        declare namespace Frame {
            enum frameAxisEnum {
                x = "x",
                y = "y",
                z = "z"
            }
            class CreateFrameDto {
                constructor(origin?: Base.Point3, normal?: Base.Vector3, direction?: Base.Vector3);
                origin?: Base.Point3 | undefined;
                normal?: Base.Vector3 | undefined;
                direction?: Base.Vector3 | undefined;
            }
            class OriginDto {
                constructor(origin?: Base.Point3);
                origin?: Base.Point3 | undefined;
            }
            class ThreePointsDto {
                constructor(origin?: Base.Point3, xPoint?: Base.Point3, planePoint?: Base.Point3);
                origin?: Base.Point3 | undefined;
                xPoint?: Base.Point3 | undefined;
                planePoint?: Base.Point3 | undefined;
            }
            class PointAndNormalDto {
                constructor(origin?: Base.Point3, normal?: Base.Vector3);
                origin?: Base.Point3 | undefined;
                normal?: Base.Vector3 | undefined;
            }
            class BestFitDto {
                constructor(points?: Base.Point3[]);
                points: Base.Point3[];
            }
            class FrameDto {
                constructor(frame?: Base.Frame);
                frame: Base.Frame;
            }
            class FramesDto {
                constructor(frames?: Base.Frame[]);
                frames: Base.Frame[];
            }
            abstract class TranslateSharedDto {
                translation?: Base.Vector3 | undefined;
            }
            class TranslateDto extends TranslateSharedDto {
                constructor(frame?: Base.Frame, translation?: Base.Vector3);
                frame: Base.Frame;
            }
            class TranslateFramesDto extends TranslateSharedDto {
                constructor(frames?: Base.Frame[], translation?: Base.Vector3);
                frames: Base.Frame[];
            }
            abstract class OffsetSharedDto {
                distance?: number | undefined;
            }
            class OffsetDto extends OffsetSharedDto {
                constructor(frame?: Base.Frame, distance?: number);
                frame: Base.Frame;
            }
            class OffsetFramesDto extends OffsetSharedDto {
                constructor(frames?: Base.Frame[], distance?: number);
                frames: Base.Frame[];
            }
            abstract class RotateSharedDto {
                axis?: frameAxisEnum | undefined;
                angle?: number | undefined;
            }
            class RotateDto extends RotateSharedDto {
                constructor(frame?: Base.Frame, axis?: frameAxisEnum, angle?: number);
                frame: Base.Frame;
            }
            class RotateFramesDto extends RotateSharedDto {
                constructor(frames?: Base.Frame[], axis?: frameAxisEnum, angle?: number);
                frames: Base.Frame[];
            }
            abstract class ChildFrameSharedDto {
                parent: Base.Frame;
            }
            class ChildFrameDto extends ChildFrameSharedDto {
                constructor(child?: Base.Frame, parent?: Base.Frame);
                child: Base.Frame;
            }
            class ChildFramesDto extends ChildFrameSharedDto {
                constructor(children?: Base.Frame[], parent?: Base.Frame);
                children: Base.Frame[];
            }
            class FramePointDto {
                constructor(frame?: Base.Frame, point?: Base.Point3);
                frame: Base.Frame;
                point: Base.Point3;
            }
            class FramePointsDto {
                constructor(frame?: Base.Frame, points?: Base.Point3[]);
                frame: Base.Frame;
                points: Base.Point3[];
            }
            class FrameVectorDto {
                constructor(frame?: Base.Frame, vector?: Base.Vector3);
                frame: Base.Frame;
                vector: Base.Vector3;
            }
            class TransformationDto {
                constructor(transformation?: Base.TransformMatrixes);
                transformation: Base.TransformMatrixes;
            }
            class FromToDto {
                constructor(to?: Base.Frame, from?: Base.Frame);
                to: Base.Frame;
                from?: Base.Frame | undefined;
            }
            class GridDto {
                constructor(frame?: Base.Frame, countX?: number, countY?: number, spacingX?: number, spacingY?: number, centered?: boolean);
                frame?: Base.Frame | undefined;
                countX?: number | undefined;
                countY?: number | undefined;
                spacingX?: number | undefined;
                spacingY?: number | undefined;
                centered?: boolean | undefined;
            }
            class PolarDto {
                constructor(frame?: Base.Frame, count?: number, radius?: number, angle?: number, startAngle?: number, rotate?: boolean);
                frame?: Base.Frame | undefined;
                count?: number | undefined;
                radius?: number | undefined;
                angle?: number | undefined;
                startAngle?: number | undefined;
                rotate?: boolean | undefined;
            }
            class HexGridDto {
                constructor(frame?: Base.Frame, countX?: number, countY?: number, radius?: number, centered?: boolean);
                frame?: Base.Frame | undefined;
                countX?: number | undefined;
                countY?: number | undefined;
                radius?: number | undefined;
                centered?: boolean | undefined;
            }
        }
        declare namespace IO {
            enum lineTypeEnum {
                continuous = "continuous",
                dashed = "dashed",
                hidden = "hidden",
                center = "center",
                dotted = "dotted"
            }
            enum hatchPatternEnum {
                solid = "solid",
                ansi31 = "ansi31",
                ansi32 = "ansi32",
                ansi37 = "ansi37"
            }
            enum dimensionKindEnum {
                linear = "linear",
                diameter = "diameter",
                radius = "radius",
                angular = "angular"
            }
            class DrawingLineSegmentDto {
                constructor(start?: Base.Point2 | Base.Point3, end?: Base.Point2 | Base.Point3);
                start: Base.Point2 | Base.Point3;
                end: Base.Point2 | Base.Point3;
            }
            class DrawingArcSegmentDto {
                constructor(center?: Base.Point2 | Base.Point3, radius?: number, startAngle?: number, endAngle?: number, normal?: Base.Vector3);
                center: Base.Point2 | Base.Point3;
                radius: number;
                startAngle: number;
                endAngle: number;
                normal?: Base.Vector3 | undefined;
            }
            class DrawingCircleSegmentDto {
                constructor(center?: Base.Point2 | Base.Point3, radius?: number, normal?: Base.Vector3);
                center: Base.Point2 | Base.Point3;
                radius: number;
                normal?: Base.Vector3 | undefined;
            }
            class DrawingPolylineSegmentDto {
                constructor(points?: (Base.Point2 | Base.Point3)[], closed?: boolean, bulges?: number[]);
                points: (Base.Point2 | Base.Point3)[];
                closed?: boolean | undefined;
                bulges?: number[] | undefined;
            }
            class DrawingSplineSegmentDto {
                constructor(controlPoints?: (Base.Point2 | Base.Point3)[], degree?: number, closed?: boolean, knots?: number[], weights?: number[]);
                controlPoints: (Base.Point2 | Base.Point3)[];
                degree?: number | undefined;
                closed?: boolean | undefined;
                knots?: number[] | undefined;
                weights?: number[] | undefined;
            }
            class DrawingEllipseSegmentDto {
                constructor(center?: Base.Point2 | Base.Point3, majorAxis?: Base.Vector2 | Base.Vector3, ratio?: number, startParameter?: number, endParameter?: number, normal?: Base.Vector3);
                center: Base.Point2 | Base.Point3;
                majorAxis: Base.Vector2 | Base.Vector3;
                ratio: number;
                startParameter?: number | undefined;
                endParameter?: number | undefined;
                normal?: Base.Vector3 | undefined;
            }
            class DrawingPathDto {
                constructor(segments?: (DrawingLineSegmentDto | DrawingArcSegmentDto | DrawingCircleSegmentDto | DrawingPolylineSegmentDto | DrawingSplineSegmentDto | DrawingEllipseSegmentDto)[]);
                segments: (DrawingLineSegmentDto | DrawingArcSegmentDto | DrawingCircleSegmentDto | DrawingPolylineSegmentDto | DrawingSplineSegmentDto | DrawingEllipseSegmentDto)[];
            }
            class DrawingTextDto {
                constructor(text?: string, position?: Base.Point2 | Base.Point3, height?: number, anchor?: "start" | "middle" | "end", rotation?: number, widthFactor?: number);
                text: string;
                position: Base.Point2 | Base.Point3;
                height?: number | undefined;
                anchor?: "start" | "middle" | "end" | undefined;
                rotation?: number | undefined;
                widthFactor?: number | undefined;
            }
            class DrawingTextSizeDto {
                width: number;
                above: number;
                below: number;
            }
            class DrawingHatchDto {
                constructor(boundaries?: DrawingPathDto[], pattern?: hatchPatternEnum, angle?: number, spacing?: number);
                boundaries: DrawingPathDto[];
                pattern?: hatchPatternEnum | undefined;
                angle?: number | undefined;
                spacing?: number | undefined;
            }
            class DrawingHatchRegionDto {
                constructor(boundaries?: DrawingPathDto[], pattern?: hatchPatternEnum, angle?: number, spacing?: number, tolerance?: number);
                boundaries: DrawingPathDto[];
                pattern?: hatchPatternEnum | undefined;
                angle?: number | undefined;
                spacing?: number | undefined;
                tolerance?: number | undefined;
            }
            class DrawingPartDto {
                constructor(layer?: string, color?: Base.Color, paths?: DrawingPathDto[], lineType?: lineTypeEnum, lineWeight?: number, texts?: DrawingTextDto[], hatches?: DrawingHatchDto[]);
                layer?: string | undefined;
                color?: Base.Color | undefined;
                paths: DrawingPathDto[];
                lineType?: lineTypeEnum | undefined;
                lineWeight?: number | undefined;
                texts?: DrawingTextDto[] | undefined;
                hatches?: DrawingHatchDto[] | undefined;
            }
            class DrawingScalePartsDto {
                constructor(parts?: DrawingPartDto[], factor?: number);
                parts: DrawingPartDto[];
                factor?: number | undefined;
            }
            class DrawingDimensionDto {
                constructor(kind?: dimensionKindEnum, start?: Base.Point2, end?: Base.Point2, direction?: Base.Vector2, offset?: number, angle?: number, value?: number, decimalPlaces?: number, upperTolerance?: number, lowerTolerance?: number, textHeight?: number, arrowLength?: number);
                kind?: dimensionKindEnum | undefined;
                start: Base.Point2;
                end: Base.Point2;
                direction?: Base.Vector2 | undefined;
                offset?: number | undefined;
                angle?: number | undefined;
                value?: number | undefined;
                decimalPlaces?: number | undefined;
                upperTolerance?: number | undefined;
                lowerTolerance?: number | undefined;
                textHeight?: number | undefined;
                arrowLength?: number | undefined;
            }
            class DrawingExtentDto {
                min: Base.Point2;
                max: Base.Point2;
            }
            class DrawingDimensionPictureDto {
                lines: Base.Point2[][];
                fills: Base.Point2[][];
                textStrokes: Base.Point2[][];
                text: DrawingTextDto;
                textPoint: Base.Point2;
                extent: DrawingExtentDto;
            }
            class DxfLineSegmentDto extends DrawingLineSegmentDto {
            }
            class DxfArcSegmentDto extends DrawingArcSegmentDto {
            }
            class DxfCircleSegmentDto extends DrawingCircleSegmentDto {
            }
            class DxfPolylineSegmentDto extends DrawingPolylineSegmentDto {
            }
            class DxfSplineSegmentDto extends DrawingSplineSegmentDto {
            }
            class DxfEllipseSegmentDto extends DrawingEllipseSegmentDto {
            }
            class DxfPathDto extends DrawingPathDto {
            }
            class DxfPathsPartDto extends DrawingPartDto {
            }
            class DxfModelDto {
                constructor(dxfPathsParts?: DrawingPartDto[], colorFormat?: "aci" | "truecolor", acadVersion?: "AC1009" | "AC1015", unit?: Base.unitOfLengthEnum, curveTolerance?: number, lineTypeScale?: number);
                dxfPathsParts: DrawingPartDto[];
                colorFormat?: "aci" | "truecolor" | undefined;
                acadVersion?: "AC1009" | "AC1015" | undefined;
                unit?: Base.unitOfLengthEnum | undefined;
                curveTolerance?: number | undefined;
                lineTypeScale?: number | undefined;
            }
            class DxfReadDto {
                constructor(dxf?: string | Uint8Array, includeHiddenLayers?: boolean);
                dxf: string | Uint8Array;
                includeHiddenLayers?: boolean | undefined;
            }
            class DxfDrawingDto {
                parts: DrawingPartDto[];
                unit?: Base.unitOfLengthEnum | undefined;
                version: string;
                warnings: string[];
            }
            class SvgModelDto {
                constructor(parts?: DrawingPartDto[], unit?: Base.unitOfLengthEnum, strokeWidth?: number, margin?: number, tolerance?: number, lineTypeScale?: number);
                parts: DrawingPartDto[];
                unit?: Base.unitOfLengthEnum | undefined;
                strokeWidth?: number | undefined;
                margin?: number | undefined;
                tolerance?: number | undefined;
                lineTypeScale?: number | undefined;
            }
            class SvgPathDataDto {
                constructor(path?: DrawingPathDto, flipY?: boolean, tolerance?: number, cubicsOnly?: boolean);
                path: DrawingPathDto;
                flipY?: boolean | undefined;
                tolerance?: number | undefined;
                cubicsOnly?: boolean | undefined;
            }
            class SvgReadDto {
                constructor(svg?: string, unit?: Base.unitOfLengthEnum, includeInvisible?: boolean);
                svg: string;
                unit?: Base.unitOfLengthEnum | undefined;
                includeInvisible?: boolean | undefined;
            }
            class SvgDrawingDto {
                parts: DrawingPartDto[];
                unit?: Base.unitOfLengthEnum | undefined;
                viewBox?: number[] | undefined;
                warnings: string[];
            }
            class SvgToDxfDto {
                constructor(svg?: string, unit?: Base.unitOfLengthEnum, includeInvisible?: boolean, colorFormat?: "aci" | "truecolor", acadVersion?: "AC1009" | "AC1015", curveTolerance?: number);
                svg: string;
                unit?: Base.unitOfLengthEnum | undefined;
                includeInvisible?: boolean | undefined;
                colorFormat?: "aci" | "truecolor" | undefined;
                acadVersion?: "AC1009" | "AC1015" | undefined;
                curveTolerance?: number | undefined;
            }
            class SvgToDxfResultDto {
                dxf: string;
                warnings: string[];
            }
            class DxfToSvgDto {
                constructor(dxf?: string | Uint8Array, includeHiddenLayers?: boolean, strokeWidth?: number, margin?: number, tolerance?: number);
                dxf: string | Uint8Array;
                includeHiddenLayers?: boolean | undefined;
                strokeWidth?: number | undefined;
                margin?: number | undefined;
                tolerance?: number | undefined;
            }
            class DxfToSvgResultDto {
                svg: string;
                warnings: string[];
            }
        }
        declare namespace Line {
            class LinePointsDto {
                constructor(start?: Base.Point3, end?: Base.Point3);
                start: Base.Point3;
                end: Base.Point3;
            }
            class LineStartEndPointsDto {
                constructor(startPoints?: Base.Point3[], endPoints?: Base.Point3[]);
                startPoints: Base.Point3[];
                endPoints: Base.Point3[];
            }
            class DrawLineDto<T> {
                constructor(line?: LinePointsDto, opacity?: number, colours?: string | string[], size?: number, updatable?: boolean, lineMesh?: T);
                line: LinePointsDto;
                opacity?: number | undefined;
                colours?: string | string[] | undefined;
                size?: number | undefined;
                updatable?: boolean | undefined;
                lineMesh?: T | undefined;
            }
            class DrawLinesDto<T> {
                constructor(lines?: LinePointsDto[], opacity?: number, colours?: string | string[], size?: number, updatable?: boolean, linesMesh?: T);
                lines: LinePointsDto[];
                opacity?: number | undefined;
                colours?: string | string[] | undefined;
                size?: number | undefined;
                updatable?: boolean | undefined;
                linesMesh?: T | undefined;
            }
            class PointsLinesDto {
                constructor(points?: Base.Point3[]);
                points: Base.Point3[];
            }
            class LineDto {
                constructor(line?: LinePointsDto);
                line: LinePointsDto;
            }
            class SegmentDto {
                constructor(segment?: Base.Segment3);
                segment: Base.Segment3;
            }
            class SegmentsDto {
                constructor(segments?: Base.Segment3[]);
                segments: Base.Segment3[];
            }
            class LinesDto {
                constructor(lines?: LinePointsDto[]);
                lines: LinePointsDto[];
            }
            class LineLineIntersectionDto {
                constructor(line1?: LinePointsDto, line2?: LinePointsDto, tolerance?: number);
                line1: LinePointsDto;
                line2: LinePointsDto;
                checkSegmentsOnly?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class LinePointDistanceDto {
                constructor(line?: LinePointsDto, point?: Base.Point3);
                line: LinePointsDto;
                point: Base.Point3;
            }
            class PointOnLineDto {
                constructor(line?: LinePointsDto, param?: number);
                line: LinePointsDto;
                param?: number | undefined;
            }
            class TransformLineDto {
                constructor(line?: LinePointsDto, transformation?: Base.TransformMatrixes);
                line: LinePointsDto;
                transformation: Base.TransformMatrixes;
            }
            class TransformsLinesDto {
                constructor(lines?: LinePointsDto[], transformation?: Base.TransformMatrixes[]);
                lines: LinePointsDto[];
                transformation: Base.TransformMatrixes[];
            }
            class TransformLinesDto {
                constructor(lines?: LinePointsDto[], transformation?: Base.TransformMatrixes);
                lines: LinePointsDto[];
                transformation: Base.TransformMatrixes;
            }
        }
        declare namespace Lists {
            enum firstLastEnum {
                first = "first",
                last = "last"
            }
            class ListItemDto<T> {
                constructor(list?: T[], index?: number, clone?: boolean);
                list: T[];
                index?: number | undefined;
                clone?: boolean | undefined;
            }
            class SubListDto<T> {
                constructor(list?: T[], indexStart?: number, indexEnd?: number, clone?: boolean);
                list: T[];
                indexStart?: number | undefined;
                indexEnd?: number | undefined;
                clone?: boolean | undefined;
            }
            class ListCloneDto<T> {
                constructor(list?: T[], clone?: boolean);
                list: T[];
                clone?: boolean | undefined;
            }
            class RepeatInPatternDto<T> {
                constructor(list?: T[]);
                list: T[];
                clone?: boolean | undefined;
                lengthLimit?: number | undefined;
            }
            class SortDto<T> {
                constructor(list?: T[], clone?: boolean, orderAsc?: boolean);
                list: T[];
                clone?: boolean | undefined;
                orderAsc?: boolean | undefined;
            }
            class SortJsonDto<T> {
                constructor(list?: T[], clone?: boolean, orderAsc?: boolean);
                list: T[];
                clone?: boolean | undefined;
                orderAsc?: boolean | undefined;
                property?: string | undefined;
            }
            class ListDto<T> {
                constructor(list?: T[]);
                list: T[];
            }
            class GroupListDto<T> {
                constructor(list?: T[], nrElements?: number, keepRemainder?: boolean);
                list: T[];
                nrElements?: number | undefined;
                keepRemainder?: boolean | undefined;
            }
            class MultiplyItemDto<T> {
                constructor(item?: T, times?: number);
                item: T;
                times?: number | undefined;
            }
            class AddItemAtIndexDto<T> {
                constructor(list?: T[], item?: T, index?: number, clone?: boolean);
                list: T[];
                item: T;
                index?: number | undefined;
                clone?: boolean | undefined;
            }
            class AddItemAtIndexesDto<T> {
                constructor(list?: T[], item?: T, indexes?: number[], clone?: boolean);
                list: T[];
                item: T;
                indexes?: number[] | undefined;
                clone?: boolean | undefined;
            }
            class AddItemsAtIndexesDto<T> {
                constructor(list?: T[], items?: T[], indexes?: number[], clone?: boolean);
                list: T[];
                items: T[];
                indexes?: number[] | undefined;
                clone?: boolean | undefined;
            }
            class RemoveItemAtIndexDto<T> {
                constructor(list?: T[], index?: number, clone?: boolean);
                list: T[];
                index?: number | undefined;
                clone?: boolean | undefined;
            }
            class RemoveItemsAtIndexesDto<T> {
                constructor(list?: T[], indexes?: number[], clone?: boolean);
                list: T[];
                indexes: number[];
                clone?: boolean | undefined;
            }
            class RemoveNthItemDto<T> {
                constructor(list?: T[], nth?: number, offset?: number, clone?: boolean);
                list: T[];
                nth?: number | undefined;
                offset?: number | undefined;
                clone?: boolean | undefined;
            }
            class RandomThresholdDto<T> {
                constructor(list?: T[], threshold?: number, clone?: boolean);
                list: T[];
                threshold?: number | undefined;
                clone?: boolean | undefined;
            }
            class RemoveDuplicatesDto<T> {
                constructor(list?: T[], clone?: boolean);
                list: T[];
                clone?: boolean | undefined;
            }
            class RemoveDuplicatesToleranceDto<T> {
                constructor(list?: T[], clone?: boolean, tolerance?: number);
                list: T[];
                tolerance?: number | undefined;
                clone?: boolean | undefined;
            }
            class GetByPatternDto<T> {
                constructor(list?: T[], pattern?: boolean[]);
                list: T[];
                pattern?: boolean[] | undefined;
            }
            class GetNthItemDto<T> {
                constructor(list?: T[], nth?: number, offset?: number, clone?: boolean);
                list: T[];
                nth?: number | undefined;
                offset?: number | undefined;
                clone?: boolean | undefined;
            }
            class GetLongestListLength<T> {
                constructor(lists?: T[]);
                lists: T[];
            }
            class MergeElementsOfLists<T> {
                constructor(lists?: T[], level?: number);
                lists: T[];
                level?: number | undefined;
            }
            class AddItemDto<T> {
                constructor(list?: T[], item?: T, clone?: boolean);
                list: T[];
                item: T;
                clone?: boolean | undefined;
            }
            class AddItemFirstLastDto<T> {
                constructor(list?: T[], item?: T, position?: firstLastEnum, clone?: boolean);
                list: T[];
                item: T;
                position?: firstLastEnum | undefined;
                clone?: boolean | undefined;
            }
            class ConcatenateDto<T> {
                constructor(lists?: T[][], clone?: boolean);
                lists: T[][];
                clone?: boolean | undefined;
            }
            class IncludesDto<T> {
                constructor(list?: T[], item?: T);
                list: T[];
                item: T;
            }
            class InterleaveDto<T> {
                constructor(lists?: T[][], clone?: boolean);
                lists: T[][];
                clone?: boolean | undefined;
            }
        }
        declare namespace Logic {
            enum BooleanOperatorsEnum {
                less = "<",
                lessOrEqual = "<=",
                greater = ">",
                greaterOrEqual = ">=",
                tripleEqual = "===",
                tripleNotEqual = "!==",
                equal = "==",
                notEqual = "!="
            }
            class ComparisonDto<T> {
                constructor(first?: T, second?: T, operator?: BooleanOperatorsEnum);
                first: T;
                second: T;
                operator?: BooleanOperatorsEnum | undefined;
            }
            class BooleanDto {
                constructor(boolean?: boolean);
                boolean?: boolean | undefined;
            }
            class BooleanListDto {
                constructor(booleans?: boolean[]);
                booleans: boolean[];
            }
            class ValueGateDto<T> {
                constructor(value?: T, boolean?: boolean);
                value: T;
                boolean?: boolean | undefined;
            }
            class TwoValueGateDto<T, U> {
                constructor(value1?: T, value2?: U);
                value1?: T | undefined;
                value2?: U | undefined;
            }
            class RandomBooleansDto {
                constructor(length?: number);
                length?: number | undefined;
                trueThreshold?: number | undefined;
            }
            class TwoThresholdRandomGradientDto {
                numbers: number[];
                thresholdTotalTrue?: number | undefined;
                thresholdTotalFalse?: number | undefined;
                nrLevels?: number | undefined;
            }
            class ThresholdBooleanListDto {
                numbers: number[];
                threshold?: number | undefined;
                inverse?: boolean | undefined;
            }
            class ThresholdGapsBooleanListDto {
                numbers: number[];
                gapThresholds: Base.Vector2[];
                inverse?: boolean | undefined;
            }
        }
        declare namespace Math {
            enum mathTwoNrOperatorEnum {
                add = "add",
                subtract = "subtract",
                multiply = "multiply",
                divide = "divide",
                power = "power",
                modulus = "modulus"
            }
            enum mathOneNrOperatorEnum {
                absolute = "absolute",
                negate = "negate",
                ln = "ln",
                log10 = "log10",
                tenPow = "tenPow",
                round = "round",
                floor = "floor",
                ceil = "ceil",
                sqrt = "sqrt",
                sin = "sin",
                cos = "cos",
                tan = "tan",
                asin = "asin",
                acos = "acos",
                atan = "atan",
                log = "log",
                exp = "exp",
                radToDeg = "radToDeg",
                degToRad = "degToRad"
            }
            enum niceStepDirectionEnum {
                up = "up",
                down = "down",
                nearest = "nearest"
            }
            enum easeEnum {
                easeInSine = "easeInSine",
                easeOutSine = "easeOutSine",
                easeInOutSine = "easeInOutSine",
                easeInQuad = "easeInQuad",
                easeOutQuad = "easeOutQuad",
                easeInOutQuad = "easeInOutQuad",
                easeInCubic = "easeInCubic",
                easeOutCubic = "easeOutCubic",
                easeInOutCubic = "easeInOutCubic",
                easeInQuart = "easeInQuart",
                easeOutQuart = "easeOutQuart",
                easeInOutQuart = "easeInOutQuart",
                easeInQuint = "easeInQuint",
                easeOutQuint = "easeOutQuint",
                easeInOutQuint = "easeInOutQuint",
                easeInExpo = "easeInExpo",
                easeOutExpo = "easeOutExpo",
                easeInOutExpo = "easeInOutExpo",
                easeInCirc = "easeInCirc",
                easeOutCirc = "easeOutCirc",
                easeInOutCirc = "easeInOutCirc",
                easeInElastic = "easeInElastic",
                easeOutElastic = "easeOutElastic",
                easeInOutElastic = "easeInOutElastic",
                easeInBack = "easeInBack",
                easeOutBack = "easeOutBack",
                easeInOutBack = "easeInOutBack",
                easeInBounce = "easeInBounce",
                easeOutBounce = "easeOutBounce",
                easeInOutBounce = "easeInOutBounce"
            }
            class ModulusDto {
                constructor(number?: number, modulus?: number);
                number?: number | undefined;
                modulus?: number | undefined;
            }
            class NumberDto {
                constructor(number?: number);
                number?: number | undefined;
            }
            class EaseDto {
                constructor(x?: number);
                x?: number | undefined;
                min?: number | undefined;
                max?: number | undefined;
                ease?: easeEnum | undefined;
            }
            class RoundToDecimalsDto {
                constructor(number?: number, decimalPlaces?: number);
                number?: number | undefined;
                decimalPlaces?: number | undefined;
            }
            class ActionOnTwoNumbersDto {
                constructor(first?: number, second?: number, operation?: mathTwoNrOperatorEnum);
                first?: number | undefined;
                second?: number | undefined;
                operation?: mathTwoNrOperatorEnum | undefined;
            }
            class TwoNumbersDto {
                constructor(first?: number, second?: number);
                first?: number | undefined;
                second?: number | undefined;
            }
            class ActionOnOneNumberDto {
                constructor(number?: number, operation?: mathOneNrOperatorEnum);
                number?: number | undefined;
                operation?: mathOneNrOperatorEnum | undefined;
            }
            class RemapNumberDto {
                constructor(number?: number, fromLow?: number, fromHigh?: number, toLow?: number, toHigh?: number);
                number?: number | undefined;
                fromLow?: number | undefined;
                fromHigh?: number | undefined;
                toLow?: number | undefined;
                toHigh?: number | undefined;
            }
            class RandomNumberDto {
                constructor(low?: number, high?: number);
                low?: number | undefined;
                high?: number | undefined;
            }
            class RandomNumbersDto {
                constructor(low?: number, high?: number, count?: number);
                low?: number | undefined;
                high?: number | undefined;
                count?: number | undefined;
            }
            class ToFixedDto {
                constructor(number?: number, decimalPlaces?: number);
                number: number;
                decimalPlaces?: number | undefined;
            }
            class ClampDto {
                constructor(number?: number, min?: number, max?: number);
                number?: number | undefined;
                min?: number | undefined;
                max?: number | undefined;
            }
            class LerpDto {
                constructor(start?: number, end?: number, t?: number);
                start?: number | undefined;
                end?: number | undefined;
                t?: number | undefined;
            }
            class InverseLerpDto {
                constructor(start?: number, end?: number, value?: number);
                start?: number | undefined;
                end?: number | undefined;
                value?: number | undefined;
            }
            class WrapDto {
                constructor(number?: number, min?: number, max?: number);
                number?: number | undefined;
                min?: number | undefined;
                max?: number | undefined;
            }
            class PingPongDto {
                constructor(t?: number, length?: number);
                t?: number | undefined;
                length?: number | undefined;
            }
            class MoveTowardsDto {
                constructor(current?: number, target?: number, maxDelta?: number);
                current?: number | undefined;
                target?: number | undefined;
                maxDelta?: number | undefined;
            }
            class ShortestAngleDto {
                constructor(from?: number, to?: number, fullTurn?: number);
                from?: number | undefined;
                to?: number | undefined;
                fullTurn?: number | undefined;
            }
            class NiceStepDto {
                constructor(number?: number, direction?: niceStepDirectionEnum);
                number?: number | undefined;
                direction?: niceStepDirectionEnum | undefined;
            }
            class EvalArithmeticDto {
                constructor(expression?: string);
                expression?: string | undefined;
            }
            class ConvertLengthDto {
                constructor(value?: number, from?: Base.unitOfLengthEnum, to?: Base.unitOfLengthEnum);
                value?: number | undefined;
                from?: Base.unitOfLengthEnum | undefined;
                to?: Base.unitOfLengthEnum | undefined;
            }
            class UnitOfLengthDto {
                constructor(unit?: Base.unitOfLengthEnum);
                unit?: Base.unitOfLengthEnum | undefined;
            }
            class FractionTextDto {
                constructor(number?: number, denominator?: number);
                number?: number | undefined;
                denominator?: number | undefined;
            }
        }
        declare namespace Mesh {
            class SignedDistanceFromPlaneToPointDto {
                constructor(point?: Base.Point3, plane?: Base.TrianglePlane3);
                point: Base.Point3;
                plane: Base.TrianglePlane3;
            }
            class TriangleDto {
                constructor(triangle?: Base.Triangle3);
                triangle: Base.Triangle3;
            }
            class PointTriangleDto {
                constructor(point?: Base.Point3, triangle?: Base.Triangle3);
                point: Base.Point3;
                triangle: Base.Triangle3;
            }
            class TriangleToleranceDto {
                constructor(triangle?: Base.Triangle3);
                triangle: Base.Triangle3;
                tolerance?: number | undefined;
            }
            class TriangleTriangleToleranceDto {
                constructor(triangle1?: Base.Triangle3, triangle2?: Base.Triangle3, tolerance?: number);
                triangle1: Base.Triangle3;
                triangle2: Base.Triangle3;
                tolerance?: number | undefined;
            }
            class MeshMeshToleranceDto {
                constructor(mesh1?: Base.Mesh3, mesh2?: Base.Mesh3, tolerance?: number);
                mesh1: Base.Mesh3;
                mesh2: Base.Mesh3;
                tolerance?: number | undefined;
            }
            class PolygonWithHolesDto {
                constructor(points?: Base.Point3[], holes?: Base.Point3[][]);
                points: Base.Point3[];
                holes?: Base.Point3[][] | undefined;
            }
            class TriangulateLoopsDto {
                constructor(loops?: Base.Point3[][], fillRule?: Base.loopFillRuleEnum);
                loops: Base.Point3[][];
                fillRule?: Base.loopFillRuleEnum | undefined;
            }
            class MeshesWithinDto {
                constructor(mesh1?: Base.Mesh3, mesh2?: Base.Mesh3, distance?: number);
                mesh1: Base.Mesh3;
                mesh2: Base.Mesh3;
                distance?: number | undefined;
            }
            class MeshPointDto {
                constructor(mesh?: Base.Mesh3, point?: Base.Point3);
                mesh: Base.Mesh3;
                point: Base.Point3;
            }
            class MeshDto {
                constructor(mesh?: Base.Mesh3);
                mesh: Base.Mesh3;
            }
            class IcosphereDto {
                constructor(center?: Base.Point3, radius?: number, detail?: number);
                center?: Base.Point3 | undefined;
                radius?: number | undefined;
                detail?: number | undefined;
            }
            class FrustumDto {
                constructor(center?: Base.Point3, direction?: Base.Vector3, bottomRadius?: number, topRadius?: number, height?: number, sides?: number);
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                bottomRadius?: number | undefined;
                topRadius?: number | undefined;
                height?: number | undefined;
                sides?: number | undefined;
            }
            class MeshToIndexedDto {
                constructor(mesh?: Base.Mesh3, tolerance?: number);
                mesh: Base.Mesh3;
                tolerance?: number | undefined;
            }
            class IndexedMeshDto {
                constructor(mesh?: Base.IndexedMesh);
                mesh: Base.IndexedMesh;
            }
            class CreasedNormalsDto {
                constructor(mesh?: Base.IndexedMesh, angle?: number);
                mesh: Base.IndexedMesh;
                angle?: number | undefined;
            }
        }
        declare namespace Point {
            class PointDto {
                constructor(point?: Base.Point3);
                point: Base.Point3;
            }
            class PointXYZDto {
                constructor(x?: number, y?: number, z?: number);
                x?: number | undefined;
                y?: number | undefined;
                z?: number | undefined;
            }
            class PointXYDto {
                constructor(x?: number, y?: number);
                x?: number | undefined;
                y?: number | undefined;
            }
            class PointsDto {
                constructor(points?: Base.Point3[]);
                points: Base.Point3[];
            }
            class TwoPointsDto {
                constructor(point1?: Base.Point3, point2?: Base.Point3);
                point1: Base.Point3;
                point2: Base.Point3;
            }
            class DrawPointDto<T> {
                constructor(point?: Base.Point3, opacity?: number, size?: number, colours?: string | string[], updatable?: boolean, pointMesh?: T);
                point: Base.Point3;
                opacity?: number | undefined;
                size?: number | undefined;
                colours?: string | string[] | undefined;
                updatable?: boolean | undefined;
                pointMesh?: T | undefined;
            }
            class DrawPointsDto<T> {
                constructor(points?: Base.Point3[], opacity?: number, size?: number, colours?: string | string[], updatable?: boolean, pointsMesh?: T);
                points: Base.Point3[];
                opacity?: number | undefined;
                size?: number | undefined;
                colours?: string | string[] | undefined;
                updatable?: boolean | undefined;
                pointsMesh?: T | undefined;
            }
            class TransformPointDto {
                constructor(point?: Base.Point3, transformation?: Base.TransformMatrixes);
                point: Base.Point3;
                transformation: Base.TransformMatrixes;
            }
            class TransformPointsDto {
                constructor(points?: Base.Point3[], transformation?: Base.TransformMatrixes);
                points: Base.Point3[];
                transformation: Base.TransformMatrixes;
            }
            class TranslatePointsWithVectorsDto {
                constructor(points?: Base.Point3[], translations?: Base.Vector3[]);
                points: Base.Point3[];
                translations: Base.Vector3[];
            }
            class TranslatePointsDto {
                constructor(points?: Base.Point3[], translation?: Base.Vector3);
                points: Base.Point3[];
                translation: Base.Vector3;
            }
            class TranslateXYZPointsDto {
                constructor(points?: Base.Point3[], x?: number, y?: number, z?: number);
                points: Base.Point3[];
                x?: number | undefined;
                y?: number | undefined;
                z?: number | undefined;
            }
            class ScalePointsCenterXYZDto {
                constructor(points?: Base.Point3[], center?: Base.Point3, scaleXyz?: Base.Vector3);
                points: Base.Point3[];
                center?: Base.Point3 | undefined;
                scaleXyz?: Base.Vector3 | undefined;
            }
            class StretchPointsDirFromCenterDto {
                constructor(points?: Base.Point3[], center?: Base.Point3, direction?: Base.Vector3, scale?: number);
                points: Base.Point3[];
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                scale?: number | undefined;
            }
            class RotatePointsCenterAxisDto {
                constructor(points?: Base.Point3[], angle?: number, axis?: Base.Vector3, center?: Base.Point3);
                points: Base.Point3[];
                angle?: number | undefined;
                axis?: Base.Vector3 | undefined;
                center?: Base.Point3 | undefined;
            }
            class TransformsForPointsDto {
                constructor(points?: Base.Point3[], transformation?: Base.TransformMatrixes[]);
                points: Base.Point3[];
                transformation: Base.TransformMatrixes[];
            }
            class ThreePointsNormalDto {
                constructor(point1?: Base.Point3, point2?: Base.Point3, point3?: Base.Point3, reverseNormal?: boolean);
                point1: Base.Point3;
                point2: Base.Point3;
                point3: Base.Point3;
                reverseNormal?: boolean | undefined;
            }
            class ThreePointsToleranceDto {
                constructor(start?: Base.Point3, center?: Base.Point3, end?: Base.Point3, tolerance?: number);
                start: Base.Point3;
                center: Base.Point3;
                end: Base.Point3;
                tolerance?: number | undefined;
            }
            class PointsMaxFilletsHalfLineDto {
                constructor(points?: Base.Point3[], checkLastWithFirst?: boolean, tolerance?: number);
                points: Base.Point3[];
                checkLastWithFirst?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class RemoveConsecutiveDuplicatesDto {
                constructor(points?: Base.Point3[], tolerance?: number, checkFirstAndLast?: boolean);
                points: Base.Point3[];
                tolerance?: number | undefined;
                checkFirstAndLast?: boolean | undefined;
            }
            class ClosestPointFromPointsDto {
                constructor(points?: Base.Point3[], point?: Base.Point3);
                points: Base.Point3[];
                point: Base.Point3;
            }
            class TwoPointsToleranceDto {
                constructor(point1?: Base.Point3, point2?: Base.Point3, tolerance?: number);
                point1: Base.Point3;
                point2: Base.Point3;
                tolerance?: number | undefined;
            }
            class StartEndPointsDto {
                constructor(startPoint?: Base.Point3, endPoint?: Base.Point3);
                startPoint: Base.Point3;
                endPoint: Base.Point3;
            }
            class StartEndPointsListDto {
                constructor(startPoint?: Base.Point3, endPoints?: Base.Point3[]);
                startPoint: Base.Point3;
                endPoints: Base.Point3[];
            }
            class MultiplyPointDto {
                constructor(point?: Base.Point3, amountOfPoints?: number);
                point: Base.Point3;
                amountOfPoints: number;
            }
            class SpiralDto {
                constructor(radius?: number, numberPoints?: number, widening?: number, factor?: number, phi?: number);
                phi?: number | undefined;
                numberPoints?: number | undefined;
                widening?: number | undefined;
                radius?: number | undefined;
                factor?: number | undefined;
            }
            class HexGridScaledToFitDto {
                constructor(width?: number, height?: number, nrHexagonsInHeight?: number, nrHexagonsInWidth?: number, centerGrid?: boolean, pointsOnGround?: boolean);
                width?: number | undefined;
                height?: number | undefined;
                nrHexagonsInWidth?: number | undefined;
                nrHexagonsInHeight?: number | undefined;
                flatTop?: boolean | undefined;
                extendTop?: boolean | undefined;
                extendBottom?: boolean | undefined;
                extendLeft?: boolean | undefined;
                extendRight?: boolean | undefined;
                centerGrid?: boolean | undefined;
                pointsOnGround?: boolean | undefined;
            }
            class HexGridCentersDto {
                constructor(nrHexagonsX?: number, nrHexagonsY?: number, radiusHexagon?: number, orientOnCenter?: boolean, pointsOnGround?: boolean);
                nrHexagonsY?: number | undefined;
                nrHexagonsX?: number | undefined;
                radiusHexagon?: number | undefined;
                orientOnCenter?: boolean | undefined;
                pointsOnGround?: boolean | undefined;
            }
            class ArcThroughThreePointsDto {
                constructor(start?: Base.Point3, middle?: Base.Point3, end?: Base.Point3, segments?: number);
                start: Base.Point3;
                middle: Base.Point3;
                end: Base.Point3;
                segments?: number | undefined;
            }
        }
        declare namespace Polyline {
            class PolylineCreateDto {
                constructor(points?: Base.Point3[], isClosed?: boolean);
                points: Base.Point3[];
                isClosed?: boolean | undefined;
            }
            class PolylinePropertiesDto {
                constructor(points?: Base.Point3[], isClosed?: boolean);
                points: Base.Point3[];
                isClosed?: boolean | undefined;
                color?: string | number[] | undefined;
            }
            class PolylineDto {
                constructor(polyline?: PolylinePropertiesDto);
                polyline: PolylinePropertiesDto;
            }
            class PolylinesDto {
                constructor(polylines?: PolylinePropertiesDto[]);
                polylines: PolylinePropertiesDto[];
            }
            class TransformPolylineDto {
                constructor(polyline?: PolylinePropertiesDto, transformation?: Base.TransformMatrixes);
                polyline: PolylinePropertiesDto;
                transformation: Base.TransformMatrixes;
            }
            class DrawPolylineDto<T> {
                constructor(polyline?: PolylinePropertiesDto, opacity?: number, colours?: string | string[], size?: number, updatable?: boolean, polylineMesh?: T);
                polyline: PolylinePropertiesDto;
                opacity?: number | undefined;
                colours?: string | string[] | undefined;
                size?: number | undefined;
                updatable?: boolean | undefined;
                polylineMesh?: T | undefined;
            }
            class DrawPolylinesDto<T> {
                constructor(polylines?: PolylinePropertiesDto[], opacity?: number, colours?: string | string[], size?: number, updatable?: boolean, polylinesMesh?: T);
                polylines: PolylinePropertiesDto[];
                opacity?: number | undefined;
                colours?: string | string[] | undefined;
                size?: number | undefined;
                updatable?: boolean | undefined;
                polylinesMesh?: T | undefined;
            }
            class SegmentsToleranceDto {
                constructor(segments?: Base.Segment3[]);
                segments: Base.Segment3[];
                tolerance?: number | undefined;
            }
            class PolylineToleranceDto {
                constructor(polyline?: PolylinePropertiesDto, tolerance?: number);
                polyline: PolylinePropertiesDto;
                tolerance?: number | undefined;
            }
            class TwoPolylinesToleranceDto {
                constructor(polyline1?: PolylinePropertiesDto, polyline2?: PolylinePropertiesDto, tolerance?: number);
                polyline1: PolylinePropertiesDto;
                polyline2: PolylinePropertiesDto;
                tolerance?: number | undefined;
            }
            class Polygon2Dto {
                constructor(points?: Base.Point2[]);
                points: Base.Point2[];
            }
            class PointInPolygon2Dto {
                constructor(points?: Base.Point2[], point?: Base.Point2);
                points: Base.Point2[];
                point: Base.Point2;
            }
            class OrientPolygon2Dto {
                constructor(points?: Base.Point2[], counterClockwise?: boolean);
                points: Base.Point2[];
                counterClockwise?: boolean | undefined;
            }
            class RoundPolygon2Dto {
                constructor(points?: Base.Point2[], radius?: number, radiusList?: number[], segments?: number);
                points: Base.Point2[];
                radius?: number | undefined;
                radiusList?: number[] | undefined;
                segments?: number | undefined;
            }
            class ClipPolygonByLine2Dto {
                constructor(points?: Base.Point2[], point?: Base.Point2, direction?: Base.Vector2, keepLeft?: boolean);
                points: Base.Point2[];
                point: Base.Point2;
                direction: Base.Vector2;
                keepLeft?: boolean | undefined;
            }
            class PolylineTangentsDto {
                constructor(polyline?: PolylinePropertiesDto, startTangent?: Base.Vector3, endTangent?: Base.Vector3);
                polyline: PolylinePropertiesDto;
                startTangent?: Base.Vector3 | undefined;
                endTangent?: Base.Vector3 | undefined;
            }
            class PolylineSweepDto {
                constructor(polyline?: PolylinePropertiesDto, firstDirection?: Base.Vector3);
                polyline: PolylinePropertiesDto;
                firstDirection?: Base.Vector3 | undefined;
            }
            class RoundPolylineDto {
                constructor(polyline?: PolylinePropertiesDto, radius?: number, segments?: number);
                polyline: PolylinePropertiesDto;
                radius?: number | undefined;
                segments?: number | undefined;
            }
        }
        declare namespace Recipes {
            class RecipeDto {
                constructor(recipe?: Base.Recipe);
                recipe: Base.Recipe;
            }
            class RecipeSurfaceMeshesDto {
                constructor(recipe?: Base.Recipe, roots?: number[], adjustZtoY?: boolean, upAxis?: Base.upAxisConversionEnum);
                recipe: Base.Recipe;
                roots?: number[] | undefined;
                upAxis?: Base.upAxisConversionEnum | undefined;
                adjustZtoY?: boolean | undefined;
            }
            class RecipeSourceDto {
                constructor(recipe?: Base.Recipe, node?: number, matrix?: Base.TransformMatrix);
                recipe: Base.Recipe;
                node?: number | undefined;
                matrix: Base.TransformMatrix;
            }
        }
        declare namespace Text {
            class TextDto {
                constructor(text?: string);
                text?: string | undefined;
            }
            class TextSplitDto {
                constructor(text?: string, separator?: string);
                text?: string | undefined;
                separator?: string | undefined;
            }
            class TextReplaceDto {
                constructor(text?: string, search?: string, replaceWith?: string);
                text?: string | undefined;
                search?: string | undefined;
                replaceWith?: string | undefined;
            }
            class TextJoinDto {
                constructor(list?: string[], separator?: string);
                list: string[];
                separator?: string | undefined;
            }
            class ToStringDto<T> {
                constructor(item?: T);
                item: T;
            }
            class ToStringEachDto<T> {
                constructor(list?: T[]);
                list: T[];
            }
            class TextFormatDto {
                constructor(text?: string, values?: string[]);
                text?: string | undefined;
                values?: string[] | undefined;
            }
            class TextSearchDto {
                constructor(text?: string, search?: string);
                text?: string | undefined;
                search?: string | undefined;
            }
            class TextSubstringDto {
                constructor(text?: string, start?: number, end?: number);
                text?: string | undefined;
                start?: number | undefined;
                end?: number | undefined;
            }
            class TextIndexDto {
                constructor(text?: string, index?: number);
                text?: string | undefined;
                index?: number | undefined;
            }
            class TextPadDto {
                constructor(text?: string, length?: number, padString?: string);
                text?: string | undefined;
                length?: number | undefined;
                padString?: string | undefined;
            }
            class TextRepeatDto {
                constructor(text?: string, count?: number);
                text?: string | undefined;
                count?: number | undefined;
            }
            class TextConcatDto {
                constructor(texts?: string[]);
                texts?: string[] | undefined;
            }
            class TextRegexDto {
                constructor(text?: string, pattern?: string, flags?: string);
                text?: string | undefined;
                pattern?: string | undefined;
                flags?: string | undefined;
            }
            class TextRegexReplaceDto {
                constructor(text?: string, pattern?: string, flags?: string, replaceWith?: string);
                text?: string | undefined;
                pattern?: string | undefined;
                flags?: string | undefined;
                replaceWith?: string | undefined;
            }
            class VectorCharDto {
                constructor(char?: string, xOffset?: number, yOffset?: number, height?: number, extrudeOffset?: number);
                char?: string | undefined;
                xOffset?: number | undefined;
                yOffset?: number | undefined;
                height?: number | undefined;
                extrudeOffset?: number | undefined;
            }
            class VectorTextDto {
                constructor(text?: string, xOffset?: number, yOffset?: number, height?: number, lineSpacing?: number, letterSpacing?: number, align?: Base.horizontalAlignEnum, extrudeOffset?: number, centerOnOrigin?: boolean);
                text?: string | undefined;
                xOffset?: number | undefined;
                yOffset?: number | undefined;
                height?: number | undefined;
                lineSpacing?: number | undefined;
                letterSpacing?: number | undefined;
                align?: Base.horizontalAlignEnum | undefined;
                extrudeOffset?: number | undefined;
                centerOnOrigin?: boolean | undefined;
            }
        }
        declare namespace Transforms {
            class RotationCenterAxisDto {
                constructor(angle?: number, axis?: Base.Vector3, center?: Base.Point3);
                angle?: number | undefined;
                axis?: Base.Vector3 | undefined;
                center?: Base.Point3 | undefined;
            }
            class RotationCenterDto {
                constructor(angle?: number, center?: Base.Point3);
                angle?: number | undefined;
                center?: Base.Point3 | undefined;
            }
            class RotationCenterYawPitchRollDto {
                constructor(yaw?: number, pitch?: number, roll?: number, center?: Base.Point3);
                yaw?: number | undefined;
                pitch?: number | undefined;
                roll?: number | undefined;
                center?: Base.Point3 | undefined;
            }
            class ScaleXYZDto {
                constructor(scaleXyz?: Base.Vector3);
                scaleXyz?: Base.Vector3 | undefined;
            }
            class StretchDirCenterDto {
                constructor(scale?: number, center?: Base.Point3, direction?: Base.Vector3);
                center?: Base.Point3 | undefined;
                direction?: Base.Vector3 | undefined;
                scale?: number | undefined;
            }
            class ScaleCenterXYZDto {
                constructor(center?: Base.Point3, scaleXyz?: Base.Vector3);
                center?: Base.Point3 | undefined;
                scaleXyz?: Base.Vector3 | undefined;
            }
            class UniformScaleDto {
                constructor(scale?: number);
                scale?: number | undefined;
            }
            class UniformScaleFromCenterDto {
                constructor(scale?: number, center?: Base.Point3);
                scale?: number | undefined;
                center?: Base.Point3 | undefined;
            }
            class TranslationXYZDto {
                constructor(translation?: Base.Vector3);
                translation?: Base.Vector3 | undefined;
            }
            class TranslationsXYZDto {
                constructor(translations?: Base.Vector3[]);
                translations: Base.Vector3[];
            }
            class TransformationDto {
                constructor(transformation?: Base.TransformMatrixes);
                transformation: Base.TransformMatrixes;
            }
            class TransformationToleranceDto {
                constructor(transformation?: Base.TransformMatrixes, tolerance?: number);
                transformation: Base.TransformMatrixes;
                tolerance?: number | undefined;
            }
            class AxisAngleDto {
                constructor(axis?: Base.Vector3, angle?: number);
                axis?: Base.Vector3 | undefined;
                angle?: number | undefined;
            }
            class EulerAnglesDto {
                constructor(angles?: Base.Vector3);
                angles?: Base.Vector3 | undefined;
            }
            class QuaternionDto {
                constructor(quaternion?: Base.Quaternion);
                quaternion: Base.Quaternion;
            }
            class TwoQuaternionsDto {
                constructor(first?: Base.Quaternion, second?: Base.Quaternion);
                first: Base.Quaternion;
                second: Base.Quaternion;
            }
            class QuaternionVectorDto {
                constructor(quaternion?: Base.Quaternion, vector?: Base.Vector3);
                quaternion: Base.Quaternion;
                vector: Base.Vector3;
            }
        }
        declare namespace Vector {
            class TwoVectorsDto {
                constructor(first?: number[], second?: number[]);
                first: number[];
                second: number[];
            }
            class VectorBoolDto {
                constructor(vector?: boolean[]);
                vector: boolean[];
            }
            class RemoveAllDuplicateVectorsDto {
                constructor(vectors?: number[][], tolerance?: number);
                vectors: number[][];
                tolerance?: number | undefined;
            }
            class RemoveConsecutiveDuplicateVectorsDto {
                constructor(vectors?: number[][], checkFirstAndLast?: boolean, tolerance?: number);
                vectors: number[][];
                checkFirstAndLast?: boolean | undefined;
                tolerance?: number | undefined;
            }
            class VectorsTheSameDto {
                constructor(vec1?: number[], vec2?: number[], tolerance?: number);
                vec1: number[];
                vec2: number[];
                tolerance?: number | undefined;
            }
            class VectorDto {
                constructor(vector?: number[]);
                vector: number[];
            }
            class VectorStringDto {
                constructor(vector?: string[]);
                vector: string[];
            }
            class Vector3Dto {
                constructor(vector?: Base.Vector3);
                vector: Base.Vector3;
            }
            class RangeMaxDto {
                constructor(max?: number);
                max?: number | undefined;
            }
            class VectorXYZDto {
                constructor(x?: number, y?: number, z?: number);
                x?: number | undefined;
                y?: number | undefined;
                z?: number | undefined;
            }
            class VectorXYDto {
                constructor(x?: number, y?: number);
                x?: number | undefined;
                y?: number | undefined;
            }
            class SpanDto {
                constructor(step?: number, min?: number, max?: number);
                step?: number | undefined;
                min?: number | undefined;
                max?: number | undefined;
            }
            class SpanEaseItemsDto {
                constructor(nrItems?: number, min?: number, max?: number, ease?: Math.easeEnum);
                nrItems?: number | undefined;
                min?: number | undefined;
                max?: number | undefined;
                ease?: Math.easeEnum | undefined;
                intervals?: boolean | undefined;
            }
            class SpanLinearItemsDto {
                constructor(nrItems?: number, min?: number, max?: number);
                nrItems?: number | undefined;
                min?: number | undefined;
                max?: number | undefined;
            }
            class RayPointDto {
                constructor(point?: Base.Point3, distance?: number, vector?: number[]);
                point: Base.Point3;
                distance?: number | undefined;
                vector: number[];
            }
            class VectorsDto {
                constructor(vectors?: number[][]);
                vectors: number[][];
            }
            class FractionTwoVectorsDto {
                constructor(fraction?: number, first?: Base.Vector3, second?: Base.Vector3);
                fraction?: number | undefined;
                first: Base.Vector3;
                second: Base.Vector3;
            }
            class VectorScalarDto {
                constructor(scalar?: number, vector?: number[]);
                scalar?: number | undefined;
                vector: number[];
            }
            class TwoVectorsReferenceDto {
                constructor(reference?: number[], first?: Base.Vector3, second?: Base.Vector3);
                reference: number[];
                first: Base.Vector3;
                second: Base.Vector3;
            }
        }
        declare namespace Asset {
            class GetAssetDto {
                constructor(fileName?: string);
                fileName: string;
            }
            class FetchDto {
                constructor(url?: string);
                url: string;
            }
            class FileDto {
                constructor(file?: File | Blob);
                file: File | Blob;
            }
            class FilesDto {
                constructor(files?: (File | Blob)[]);
                files: (File | Blob)[];
            }
            class AssetFileDto {
                constructor(assetFile?: File, hidden?: boolean);
                assetFile: File;
                hidden?: boolean | undefined;
            }
            class AssetFileByUrlDto {
                constructor(assetFile?: string, rootUrl?: string, hidden?: boolean);
                assetFile: string;
                rootUrl: string;
                hidden?: boolean | undefined;
            }
            class DownloadDto {
                constructor(fileName?: string, content?: string | Blob, extension?: string, contentType?: string);
                fileName: string;
                content: string | Blob;
                extension?: string | undefined;
                contentType?: string | undefined;
            }
            class AssetGlbDataDto {
                constructor(glbData?: Uint8Array, fileName?: string, hidden?: boolean);
                glbData: Uint8Array;
                fileName?: string | undefined;
                hidden?: boolean | undefined;
            }
            class BlobToFileDto {
                constructor(blob?: Blob, fileName?: string, mimeType?: string);
                blob: Blob;
                fileName?: string | undefined;
                mimeType?: string | undefined;
            }
            class ArrayBufferToUint8ArrayDto {
                constructor(arrayBuffer?: ArrayBuffer);
                arrayBuffer: ArrayBuffer;
            }
            class Uint8ArrayToArrayBufferDto {
                constructor(uint8Array?: Uint8Array);
                uint8Array: Uint8Array;
            }
        }
        declare namespace CSV {
            class ParseToArrayDto {
                constructor(csv?: string, rowSeparator?: string, columnSeparator?: string);
                csv?: string | undefined;
                rowSeparator?: string | undefined;
                columnSeparator?: string | undefined;
            }
            class ParseToJsonDto {
                constructor(csv?: string, headerRow?: number, dataStartRow?: number, rowSeparator?: string, columnSeparator?: string, numberColumns?: string[]);
                csv?: string | undefined;
                headerRow?: number | undefined;
                dataStartRow?: number | undefined;
                rowSeparator?: string | undefined;
                columnSeparator?: string | undefined;
                numberColumns?: string[] | undefined;
            }
            class ParseToJsonWithHeadersDto {
                constructor(csv?: string, headers?: string[], dataStartRow?: number, rowSeparator?: string, columnSeparator?: string, numberColumns?: string[]);
                csv?: string | undefined;
                headers?: string[] | undefined;
                dataStartRow?: number | undefined;
                rowSeparator?: string | undefined;
                columnSeparator?: string | undefined;
                numberColumns?: string[] | undefined;
            }
            class QueryColumnDto {
                constructor(csv?: string, column?: string, headerRow?: number, dataStartRow?: number, rowSeparator?: string, columnSeparator?: string, asNumber?: boolean);
                csv?: string | undefined;
                column?: string | undefined;
                headerRow?: number | undefined;
                dataStartRow?: number | undefined;
                rowSeparator?: string | undefined;
                columnSeparator?: string | undefined;
                asNumber?: boolean | undefined;
            }
            class QueryRowsByValueDto {
                constructor(csv?: string, column?: string, value?: string, headerRow?: number, dataStartRow?: number, rowSeparator?: string, columnSeparator?: string, numberColumns?: string[]);
                csv?: string | undefined;
                column?: string | undefined;
                value?: string | undefined;
                headerRow?: number | undefined;
                dataStartRow?: number | undefined;
                rowSeparator?: string | undefined;
                columnSeparator?: string | undefined;
                numberColumns?: string[] | undefined;
            }
            class ArrayToCsvDto {
                constructor(array?: (string | number | boolean | null | undefined)[][], rowSeparator?: string, columnSeparator?: string);
                array?: (string | number | boolean | null | undefined)[][] | undefined;
                rowSeparator?: string | undefined;
                columnSeparator?: string | undefined;
            }
            class JsonToCsvDto<T = Record<string, unknown>> {
                constructor(json?: T[], headers?: string[], includeHeaders?: boolean, rowSeparator?: string, columnSeparator?: string);
                json?: T[] | undefined;
                headers?: string[] | undefined;
                includeHeaders?: boolean | undefined;
                rowSeparator?: string | undefined;
                columnSeparator?: string | undefined;
            }
            class JsonToCsvAutoDto<T = Record<string, unknown>> {
                constructor(json?: T[], includeHeaders?: boolean, rowSeparator?: string, columnSeparator?: string);
                json?: T[] | undefined;
                includeHeaders?: boolean | undefined;
                rowSeparator?: string | undefined;
                columnSeparator?: string | undefined;
            }
            class GetHeadersDto {
                constructor(csv?: string, headerRow?: number, rowSeparator?: string, columnSeparator?: string);
                csv?: string | undefined;
                headerRow?: number | undefined;
                rowSeparator?: string | undefined;
                columnSeparator?: string | undefined;
            }
            class GetRowCountDto {
                constructor(csv?: string, hasHeaders?: boolean, dataStartRow?: number, rowSeparator?: string, columnSeparator?: string);
                csv?: string | undefined;
                hasHeaders?: boolean | undefined;
                dataStartRow?: number | undefined;
                rowSeparator?: string | undefined;
                columnSeparator?: string | undefined;
            }
        }
        declare namespace JSON {
            class StringifyDto {
                constructor(json?: unknown);
                json: unknown;
            }
            class ParseDto {
                constructor(text?: string);
                text?: string | undefined;
            }
            class QueryDto {
                constructor(json?: unknown, query?: string);
                json: unknown;
                query: string;
            }
            class SetValueOnPropDto {
                constructor(json?: unknown, value?: unknown, property?: string);
                json: unknown;
                value: unknown;
                property?: string | undefined;
            }
            class GetJsonFromArrayByFirstPropMatchDto {
                constructor(jsonArray?: unknown[], property?: string, match?: unknown);
                jsonArray: unknown[];
                property?: string | undefined;
                match: unknown;
            }
            class GetValueOnPropDto {
                constructor(json?: unknown, property?: string);
                json: unknown;
                property?: string | undefined;
            }
            class SetValueDto {
                constructor(json?: unknown, value?: unknown, path?: string, prop?: string);
                json: unknown;
                value: unknown;
                path?: string | undefined;
                prop?: string | undefined;
            }
            class SetValuesOnPathsDto {
                constructor(json?: unknown, values?: unknown[], paths?: string[], props?: string[]);
                json: unknown;
                values: unknown[];
                paths: string[];
                props: string[];
            }
            class PathsDto {
                constructor(json?: unknown, query?: string);
                json: unknown;
                query: string;
            }
            class JsonDto {
                constructor(json?: unknown);
                json: unknown;
            }
        }
        declare namespace Tag {
            class DrawTagDto {
                constructor(tag?: TagDto, updatable?: boolean, tagVariable?: TagDto);
                tag: TagDto;
                updatable?: boolean | undefined;
                tagVariable?: TagDto | undefined;
            }
            class DrawTagsDto {
                constructor(tags?: TagDto[], updatable?: boolean, tagsVariable?: TagDto[]);
                tags: TagDto[];
                updatable?: boolean | undefined;
                tagsVariable?: TagDto[] | undefined;
            }
            class TagDto {
                constructor(text?: string, position?: Base.Point3, colour?: string, size?: number, adaptDepth?: boolean, needsUpdate?: boolean, id?: string);
                text: string;
                position?: Base.Point3 | undefined;
                colour?: string | undefined;
                size?: number | undefined;
                adaptDepth?: boolean | undefined;
                needsUpdate?: boolean | undefined;
                id?: string | undefined;
            }
        }
        declare namespace Time {
            class PostFromIframe {
                constructor(data?: any, targetOrigin?: string);
                data: any;
                targetOrigin: string;
            }
        }
        declare namespace Verb {
            class CurveDto {
                constructor(curve?: any);
                curve: any;
            }
            class LineDto {
                constructor(line?: Base.Line3);
                line: Base.Line3;
            }
            class LinesDto {
                constructor(lines?: Base.Line3[]);
                lines: Base.Line3[];
            }
            class PolylineDto {
                constructor(polyline?: Base.Polyline3);
                polyline: Base.Polyline3;
            }
            class PolylinesDto {
                constructor(polylines?: Base.Polyline3[]);
                polylines: Base.Polyline3[];
            }
            class CurvesDto {
                constructor(curves?: any[]);
                curves: any[];
            }
            class ClosestPointDto {
                constructor(curve?: any, point?: Base.Point3);
                curve: any;
                point: Base.Point3;
            }
            class ClosestPointsDto {
                constructor(curve?: any, points?: Base.Point3[]);
                curve: any;
                points: Base.Point3[];
            }
            class BezierCurveDto {
                constructor(points?: Base.Point3[], weights?: number[]);
                points: Base.Point3[];
                weights: number[];
            }
            class DrawCurveDto<T> {
                constructor(curve?: any, opacity?: number, colours?: string | string[], size?: number, updatable?: boolean, curveMesh?: T);
                curve: any;
                opacity: number;
                colours: string | string[];
                size: number;
                updatable: boolean;
                curveMesh?: T | undefined;
            }
            class CurveParameterDto {
                constructor(curve?: any, parameter?: number);
                curve: any;
                parameter: number;
            }
            class CurvesParameterDto {
                constructor(curves?: any[], parameter?: number);
                curves: any;
                parameter: number;
            }
            class CurveTransformDto {
                constructor(curve?: any, transformation?: Base.TransformMatrixes);
                curve: any;
                transformation: Base.TransformMatrixes;
            }
            class CurvesTransformDto {
                constructor(curves?: any[], transformation?: Base.TransformMatrixes);
                curves: any[];
                transformation: Base.TransformMatrixes;
            }
            class CurveToleranceDto {
                constructor(curve?: any, tolerance?: number);
                curve: any;
                tolerance: number;
            }
            class CurveLengthToleranceDto {
                constructor(curve?: any, length?: number, tolerance?: number);
                curve: any;
                length: number;
                tolerance: number;
            }
            class CurveDerivativesDto {
                constructor(curve?: any, parameter?: number, numDerivatives?: number);
                curve: any;
                numDerivatives: number;
                parameter: number;
            }
            class CurveSubdivisionsDto {
                constructor(curve?: any, subdivision?: number);
                curve: any;
                subdivision: number;
            }
            class CurvesSubdivisionsDto {
                constructor(curves?: any[], subdivision?: number);
                curves: any[];
                subdivision: number;
            }
            class CurvesDivideLengthDto {
                constructor(curves?: any[], length?: number);
                curves: any[];
                length: number;
            }
            class CurveDivideLengthDto {
                constructor(curve?: any, length?: number);
                curve: any;
                length: number;
            }
            class DrawCurvesDto<T> {
                constructor(curves?: any[], opacity?: number, colours?: string | string[], size?: number, updatable?: boolean, curvesMesh?: T);
                curves: any[];
                opacity: number;
                colours: string | string[];
                size: number;
                updatable: boolean;
                curvesMesh?: T | undefined;
            }
            class CurveNurbsDataDto {
                constructor(degree?: number, weights?: number[], knots?: number[], points?: Base.Point3[]);
                degree: number;
                weights: number[];
                knots: number[];
                points: Base.Point3[];
            }
            class CurvePathDataDto {
                constructor(degree?: number, points?: Base.Point3[]);
                degree: number;
                points: Base.Point3[];
            }
            class EllipseDto {
                constructor(ellipse?: any);
                ellipse: any;
            }
            class CircleDto {
                constructor(circle?: any);
                circle: any;
            }
            class ArcDto {
                constructor(arc?: any);
                arc: any;
            }
            class EllipseParametersDto {
                constructor(xAxis?: Base.Vector3, yAxis?: Base.Vector3, center?: Base.Point3);
                xAxis: Base.Vector3;
                yAxis: Base.Vector3;
                center: Base.Point3;
            }
            class CircleParametersDto {
                constructor(xAxis?: Base.Vector3, yAxis?: Base.Vector3, radius?: number, center?: Base.Point3);
                xAxis: Base.Vector3;
                yAxis: Base.Vector3;
                radius: number;
                center: Base.Point3;
            }
            class ArcParametersDto {
                constructor(minAngle?: number, maxAngle?: number, xAxis?: Base.Vector3, yAxis?: Base.Vector3, radius?: number, center?: Base.Point3);
                minAngle: number;
                maxAngle: number;
                xAxis: Base.Vector3;
                yAxis: Base.Vector3;
                radius: number;
                center: Base.Point3;
            }
            class EllipseArcParametersDto {
                constructor(minAngle?: number, maxAngle?: number, xAxis?: Base.Vector3, yAxis?: Base.Vector3, center?: Base.Point3);
                minAngle: number;
                maxAngle: number;
                xAxis: Base.Vector3;
                yAxis: Base.Vector3;
                center: Base.Point3;
            }
            class SurfaceDto {
                constructor(surface?: any);
                surface: any;
            }
            class SurfaceTransformDto {
                constructor(surface?: any, transformation?: Base.TransformMatrixes);
                surface: any;
                transformation: Base.TransformMatrixes;
            }
            class SurfaceParameterDto {
                constructor(surface?: any, parameter?: number, useV?: boolean);
                surface: any;
                parameter: number;
                useV: boolean;
            }
            class IsocurvesParametersDto {
                constructor(surface?: any, parameters?: number[], useV?: boolean);
                surface: any;
                parameters: number[];
                useV: boolean;
            }
            class IsocurveSubdivisionDto {
                constructor(surface?: any, useV?: boolean, includeLast?: boolean, includeFirst?: boolean, isocurveSegments?: number);
                surface: any;
                useV: boolean;
                includeLast: boolean;
                includeFirst: boolean;
                isocurveSegments: number;
            }
            class DerivativesDto {
                constructor(surface?: any, u?: number, v?: number, numDerivatives?: number);
                surface: any;
                u: number;
                v: number;
                numDerivatives: number;
            }
            class SurfaceLocationDto {
                constructor(surface?: any, u?: number, v?: number);
                surface: any;
                u: number;
                v: number;
            }
            class CornersDto {
                constructor(point1?: Base.Point3, point2?: Base.Point3, point3?: Base.Point3, point4?: Base.Point3);
                point1: Base.Point3;
                point2: Base.Point3;
                point3: Base.Point3;
                point4: Base.Point3;
            }
            class SurfaceParamDto {
                constructor(surface?: any, point?: Base.Point3);
                surface: any;
                point: Base.Point3;
            }
            class KnotsControlPointsWeightsDto {
                constructor(degreeU?: number, degreeV?: number, knotsU?: number[], knotsV?: number[], points?: Base.Point3[], weights?: number[]);
                degreeU: number;
                degreeV: number;
                knotsU: number[];
                knotsV: number[];
                points: Base.Point3[];
                weights: number[];
            }
            class LoftCurvesDto {
                constructor(degreeV?: number, curves?: any[]);
                degreeV: number;
                curves: any[];
            }
            class DrawSurfaceDto<T> {
                constructor(surface?: any, opacity?: number, colours?: string | string[], updatable?: boolean, hidden?: boolean, surfaceMesh?: T, drawTwoSided?: boolean, backFaceColour?: string, backFaceOpacity?: number);
                surface: any;
                opacity: number;
                colours: string | string[];
                updatable: boolean;
                hidden: boolean;
                surfaceMesh?: T | undefined;
                drawTwoSided: boolean;
                backFaceColour: string;
                backFaceOpacity: number;
            }
            class DrawSurfacesDto<T> {
                constructor(surfaces?: any[], opacity?: number, colours?: string | string[], updatable?: boolean, hidden?: boolean, surfacesMesh?: T, drawTwoSided?: boolean, backFaceColour?: string, backFaceOpacity?: number);
                surfaces: any[];
                opacity: number;
                colours: string | string[];
                updatable: boolean;
                hidden: boolean;
                surfacesMesh?: T | undefined;
                drawTwoSided: boolean;
                backFaceColour: string;
                backFaceOpacity: number;
            }
            class DrawSurfacesColoursDto<T> {
                constructor(surfaces?: any[], colours?: string[], opacity?: number, updatable?: boolean, hidden?: boolean, surfacesMesh?: T, drawTwoSided?: boolean, backFaceColour?: string, backFaceOpacity?: number);
                surfaces: any[];
                opacity: number;
                colours: string | string[];
                updatable: boolean;
                hidden: boolean;
                surfacesMesh?: T | undefined;
                drawTwoSided: boolean;
                backFaceColour: string;
                backFaceOpacity: number;
            }
            class ConeAndCylinderParametersDto {
                constructor(axis?: Base.Vector3, xAxis?: Base.Vector3, base?: Base.Point3, height?: number, radius?: number);
                axis: Base.Vector3;
                xAxis: Base.Vector3;
                base: Base.Point3;
                height: number;
                radius: number;
            }
            class ConeDto {
                constructor(cone?: any);
                cone: any;
            }
            class CylinderDto {
                constructor(cylinder?: any);
                cylinder: any;
            }
            class ExtrusionParametersDto {
                constructor(profile?: any, direction?: Base.Vector3);
                profile: any;
                direction: Base.Vector3;
            }
            class ExtrusionDto {
                constructor(extrusion?: any);
                extrusion: any;
            }
            class SphericalParametersDto {
                constructor(radius?: number, center?: number[]);
                radius: number;
                center: number[];
            }
            class SphereDto {
                constructor(sphere?: any);
                sphere: any;
            }
            class RevolutionParametersDto {
                constructor(profile?: any, center?: number[], axis?: number[], angle?: number);
                profile: any;
                center: number[];
                axis: number[];
                angle: number;
            }
            class RevolutionDto {
                constructor(revolution?: any);
                revolution: any;
            }
            class SweepParametersDto {
                constructor(profile?: any, rail?: any);
                profile: any;
                rail: any;
            }
            class SweepDto {
                constructor(sweep?: any);
                sweep: any;
            }
            class CurveCurveDto {
                constructor(firstCurve?: any, secondCurve?: any, tolerance?: number);
                firstCurve: any;
                secondCurve: number[];
                tolerance?: number | undefined;
            }
            class CurveSurfaceDto {
                constructor(curve?: any, surface?: any, tolerance?: number);
                curve: any;
                surface: any;
                tolerance?: number | undefined;
            }
            class SurfaceSurfaceDto {
                constructor(firstSurface?: any, secondSurface?: any, tolerance?: number);
                firstSurface: any;
                secondSurface: any;
                tolerance?: number | undefined;
            }
            class CurveCurveIntersectionsDto {
                constructor(intersections?: BaseTypes.CurveCurveIntersection[]);
                intersections: BaseTypes.CurveCurveIntersection[];
            }
            class CurveSurfaceIntersectionsDto {
                constructor(intersections?: BaseTypes.CurveSurfaceIntersection[]);
                intersections: BaseTypes.CurveSurfaceIntersection[];
            }
        }
    }
    declare namespace Models {
        declare namespace Point {
            declare class HexGridData {
                centers: Base.Point3[];
                hexagons: Base.Point3[][];
                shortestDistEdge: number | undefined;
                longestDistEdge: number | undefined;
                maxFilletRadius: number | undefined;
            }
        }
        declare namespace Text {
            declare class VectorCharData {
                constructor(width?: number, height?: number, paths?: Base.Point3[][]);
                width: number;
                height: number;
                paths: Base.Point3[][];
            }
            declare class VectorTextData {
                constructor(width?: number, height?: number, chars?: VectorCharData[]);
                width: number;
                height: number;
                chars: VectorCharData[];
            }
        }
        declare namespace OCCT {
            interface Clash {
                indexA: number;
                indexB: number;
                distance: number;
                volume: number;
                pointA: Base.Point3;
                pointB: Base.Point3;
            }
            interface CurveClosestPoint {
                point: Base.Point3;
                param: number;
                length: number;
                distance: number;
                edgeIndex: number;
            }
            interface CurveCurvature {
                point: Base.Point3;
                tangent: Base.Vector3;
                normal: Base.Vector3;
                binormal: Base.Vector3;
                curvature: number;
                radius: number;
                center: Base.Point3;
                torsion: number;
                isStraight: boolean;
            }
            interface CurveKink {
                point: Base.Point3;
                edgeIndex: number;
                angle: number;
            }
            interface CurveExtreme {
                point: Base.Point3;
                param: number;
                length: number;
                height: number;
                isMaximum: boolean;
                isGlobal: boolean;
            }
            interface CurveIntersection {
                point: Base.Point3;
                paramA: number;
                paramB: number;
                edgeIndexA: number;
                edgeIndexB: number;
                isOverlap: boolean;
            }
            interface CurveFaceIntersection {
                point: Base.Point3;
                param: number;
                edgeIndex: number;
                u: number;
                v: number;
                isOverlap: boolean;
            }
            interface ShapeExtremum {
                pointA: Base.Point3;
                pointB: Base.Point3;
                distance: number;
                supportA: OCCT.shapeTypeEnum;
                supportB: OCCT.shapeTypeEnum;
                indexA: number;
                indexB: number;
                uA: number;
                vA: number;
                uB: number;
                vB: number;
            }
            interface AngleBetween {
                angle: number;
                pointA: Base.Point3;
                pointB: Base.Point3;
                directionA: Base.Vector3;
                directionB: Base.Vector3;
            }
            interface DihedralAngle {
                angle: number;
                isConvex: boolean;
                point: Base.Point3;
                normalA: Base.Vector3;
                normalB: Base.Vector3;
                faceIndexA: number;
                faceIndexB: number;
            }
            interface MinCurvatureRadius {
                radius: number;
                point: Base.Point3;
                support: OCCT.shapeTypeEnum;
                index: number;
            }
            interface FaceSignature {
                index: number;
                type: OCCT.surfaceTypeEnum;
                area: number;
                centre: Base.Point3;
                normal: Base.Vector3;
                box: {
                    min: Base.Point3;
                    max: Base.Point3;
                };
            }
            interface EdgeSignature {
                index: number;
                type: OCCT.curveTypeEnum;
                isDegenerate: boolean;
                length: number;
                midpoint: Base.Point3;
                tangent: Base.Vector3;
            }
            interface ShapeSignatures {
                faces: FaceSignature[];
                edges: EdgeSignature[];
            }
            interface FaceClosestPoint {
                point: Base.Point3;
                u: number;
                v: number;
                distance: number;
                normal: Base.Vector3;
                isOnBoundary: boolean;
            }
            interface FaceCurvature {
                point: Base.Point3;
                normal: Base.Vector3;
                maxCurvature: number;
                minCurvature: number;
                meanCurvature: number;
                gaussianCurvature: number;
                maxDirection: Base.Vector3;
                minDirection: Base.Vector3;
                isUmbilic: boolean;
                isDefined: boolean;
            }
            interface SubShapeCounts {
                solids: number;
                shells: number;
                faces: number;
                wires: number;
                edges: number;
            }
            interface AssemblyHierarchyNode {
                id: string;
                parentId?: string | undefined;
                depth: number;
                label: string;
                name: string;
                isAssembly: boolean;
                isInstance: boolean;
                definitionId?: string | undefined;
                definitionName?: string | undefined;
                refersToAssembly?: boolean | undefined;
                refersToPart?: boolean | undefined;
                nodeType: string;
                isPart: boolean;
                isSubShape: boolean;
                isFreeShape: boolean;
                isCompound: boolean;
                hasGeometry: boolean;
                shapeType?: string | undefined;
                subShapeCounts?: SubShapeCounts | undefined;
                visible: boolean;
                colorRgba?: Base.ColorRGBA | undefined;
                transform?: Base.TransformMatrix | undefined;
            }
            interface AssemblyHierarchyResult {
                version: string;
                totalNodes: number;
                nodes: AssemblyHierarchyNode[];
            }
            interface AssemblyJsonResult {
                version: string;
                nodes: AssemblyNodeJson[];
                error?: string | undefined;
            }
            interface AssemblyLoadedPartDef {
                id: string;
                sourceDocumentIndex: number;
                sourceLabel?: string | undefined;
                name?: string | undefined;
                colorRgba?: Base.ColorRGBA | undefined;
            }
            interface AssemblyNodeDef {
                id: string;
                type: "assembly" | "instance";
                name: string;
                parentId?: string | undefined;
                partId?: string | undefined;
                translation?: Base.Point3 | undefined;
                rotation?: Base.Vector3 | undefined;
                scale?: number | undefined;
                matrix?: Base.TransformMatrix | Base.TransformMatrixes | undefined;
                colorRgba?: Base.ColorRGBA | undefined;
                properties?: Record<string, string | number | boolean> | undefined;
            }
            interface AssemblyNodeJson {
                id: string;
                parentId?: string | undefined;
                depth: number;
                name: string;
                isAssembly: boolean;
                isInstance: boolean;
                definitionId?: string | undefined;
                definitionName?: string | undefined;
                visible: boolean;
                colorRgba?: Base.ColorRGBA | undefined;
                transform?: Base.TransformMatrix | undefined;
            }
            interface AssemblyPartDef<T> {
                id: string;
                shape: T;
                name: string;
                colorRgba?: Base.ColorRGBA | undefined;
                edgeColorRgba?: Base.ColorRGBA | undefined;
                metallic?: number | undefined;
                roughness?: number | undefined;
                emissiveRgb?: Base.ColorRGB | undefined;
                faceColors?: AssemblySubShapeColor[] | undefined;
                edgeColors?: AssemblySubShapeColor[] | undefined;
                properties?: Record<string, string | number | boolean> | undefined;
            }
            interface AssemblySubShapeColor {
                indexes: number[];
                colorRgba: Base.ColorRGBA;
                metallic?: number | undefined;
                roughness?: number | undefined;
                emissiveRgb?: Base.ColorRGB | undefined;
            }
            interface AssemblyPartUpdateDef<T> {
                label: string;
                shape?: T | undefined;
                name?: string | undefined;
                colorRgba?: Base.ColorRGBA | undefined;
            }
            interface AssemblyStructureDef<T> {
                parts: AssemblyPartDef<T>[];
                nodes: AssemblyNodeDef[];
                removals?: string[] | undefined;
                partUpdates?: AssemblyPartUpdateDef<T>[] | undefined;
                loadedParts?: AssemblyLoadedPartDef[] | undefined;
                lengthUnit?: "mm" | "cm" | "m" | "in" | undefined;
                clearDocument: boolean;
            }
            interface DocumentPartInfo {
                label: string;
                name: string;
                type: string;
                isFree: boolean;
                color?: Base.ColorRGBA | undefined;
                instanceCount: number;
            }
            interface LabelColorInfo {
                hasColor: boolean;
                r: number;
                g: number;
                b: number;
                a: number;
            }
            interface LabelInfo {
                label: string;
                name: string;
                type: string;
                isSimpleShape: boolean;
                isAssembly: boolean;
                isReference: boolean;
                isComponent: boolean;
                isCompound: boolean;
                isSubShape: boolean;
                isFreeShape: boolean;
                refLabel?: string | undefined;
                refName?: string | undefined;
                children?: string[] | undefined;
                shapeType?: string | undefined;
            }
            interface LabelTransformInfo {
                matrix: number[];
                translation: Base.Point3;
                quaternion: [
                    number,
                    number,
                    number,
                    number
                ];
                scale: number;
            }
            interface BRepGraphResult {
                ok: boolean;
                error?: string | undefined;
            }
            interface BRepGraphAnalysis extends BRepGraphResult {
                solids: number;
                shells: number;
                faces: number;
                wires: number;
                edges: number;
                coedges: number;
                vertices: number;
                compounds: number;
                compSolids: number;
                surfaces: number;
                curves3d: number;
                curves2d: number;
                nodes: number;
                products: number;
                occurrences: number;
                rootProducts: number;
                generation: number;
            }
            interface BRepGraphFaceAdjacency {
                index: number;
                adjacent: number[];
                edges: number[];
                nbWires: number;
                outerWire: number;
            }
            interface BRepGraphFaceAdjacencyResult extends BRepGraphResult {
                faces: BRepGraphFaceAdjacency[];
            }
            interface BRepGraphEdgeFace {
                index: number;
                faces: number[];
                nbFaces: number;
                boundary: boolean;
                manifold: boolean;
                degenerated: boolean;
                startVertex: number;
                endVertex: number;
                tolerance: number;
            }
            interface BRepGraphEdgeFaceMapResult extends BRepGraphResult {
                edges: BRepGraphEdgeFace[];
            }
            interface BRepGraphVertex {
                index: number;
                point: Base.Point3;
                tolerance: number;
                edges: number[];
            }
            interface BRepGraphVertexEdgeMapResult extends BRepGraphResult {
                vertices: BRepGraphVertex[];
            }
            type BRepGraphSurfaceType = "Plane" | "Cylinder" | "Cone" | "Sphere" | "Torus" | "BezierSurface" | "BSplineSurface" | "SurfaceOfRevolution" | "SurfaceOfExtrusion" | "OffsetSurface" | "OtherSurface" | "None";
            interface BRepGraphFaceGeometry {
                index: number;
                surfaceType: BRepGraphSurfaceType;
                tolerance: number;
                hasTriangulation: boolean;
                naturalRestriction: boolean;
                uvBounds: [
                    number,
                    number,
                    number,
                    number
                ];
                nbWires: number;
                uid: number;
            }
            interface BRepGraphFaceInfoResult extends BRepGraphResult {
                faces: BRepGraphFaceGeometry[];
            }
            type BRepGraphCurveType = "Line" | "Circle" | "Ellipse" | "Hyperbola" | "Parabola" | "BezierCurve" | "BSplineCurve" | "OffsetCurve" | "OtherCurve" | "None";
            type BRepGraphContinuity = "C0" | "G1" | "C1" | "G2" | "C2" | "C3" | "CN";
            interface BRepGraphEdgeGeometry {
                index: number;
                curveType: BRepGraphCurveType;
                hasCurve: boolean;
                degenerated: boolean;
                sameParameter: boolean;
                maxContinuity: BRepGraphContinuity;
                range: [
                    number,
                    number
                ] | null;
                uid: number;
            }
            interface BRepGraphEdgeInfoResult extends BRepGraphResult {
                edges: BRepGraphEdgeGeometry[];
            }
            interface BRepGraphContainmentResult extends BRepGraphResult {
                shellsOfFace: number[][];
                solidsOfShell: number[][];
                solidsOfFace: number[][];
            }
            interface BRepGraphWire {
                index: number;
                closed: boolean;
                outer: boolean;
                nbCoEdges: number;
                nbDistinctEdges: number;
                face: number;
            }
            interface BRepGraphWireInfoResult extends BRepGraphResult {
                wires: BRepGraphWire[];
            }
            interface BRepGraphNodeRef {
                kind: string;
                index: number;
            }
            interface BRepGraphProduct {
                index: number;
                isAssembly: boolean;
                isPart: boolean;
                shapeRoot: BRepGraphNodeRef | null;
                components: number[];
            }
            interface BRepGraphOccurrence {
                index: number;
                product: number;
                parentProduct: number;
                matrix: number[];
            }
            interface BRepGraphAssemblyResult extends BRepGraphResult {
                rootProducts: number[];
                products: BRepGraphProduct[];
                occurrences: BRepGraphOccurrence[];
            }
            interface BRepGraphIssue {
                severity: "error" | "warning";
                node: BRepGraphNodeRef;
                description: string;
            }
            interface BRepGraphValidationResult extends BRepGraphResult {
                valid: boolean;
                errors: number;
                warnings: number;
                issues: BRepGraphIssue[];
            }
            interface BRepGraphDumpSolid {
                index: number;
                uid: number;
            }
            interface BRepGraphDumpShell {
                index: number;
                uid: number;
                nbFaces: number;
                closed: boolean;
                solids: number[];
            }
            interface BRepGraphDumpFace {
                index: number;
                uid: number;
                surfaceType: BRepGraphSurfaceType;
                shells: number[];
                edges: number[];
            }
            interface BRepGraphDumpEdge {
                index: number;
                uid: number;
                startVertex: number;
                endVertex: number;
                degenerated: boolean;
                faces: number[];
            }
            interface BRepGraphDumpVertex {
                index: number;
                uid: number;
                point: Base.Point3;
                edges: number[];
            }
            interface BRepGraphDumpResult extends BRepGraphResult {
                solids: BRepGraphDumpSolid[];
                shells: BRepGraphDumpShell[];
                faces: BRepGraphDumpFace[];
                edges: BRepGraphDumpEdge[];
                vertices: BRepGraphDumpVertex[];
            }
            interface BRepGraphNodeLookup {
                valid: boolean;
                kind?: string | undefined;
                index?: number | undefined;
                uid?: number | undefined;
            }
            type CornerClassification = "planar" | "developable" | "solid3d" | "tooFar" | "noVertex" | "notFound";
            interface CornerResult {
                index: number;
                point: Base.Point3;
                snapDistance: number;
                valence: number;
                incidentFaces: number;
                classification: CornerClassification;
                action: string;
                taperFactor: number;
                applied: boolean;
                message: string;
            }
            interface CornerByPointReport {
                ok: boolean;
                modified: boolean;
                results: CornerResult[];
                error?: string | undefined;
            }
            interface DesignIssue {
                path: string;
                message: string;
            }
            interface DesignFeatureReport {
                id: string;
                type: string;
                status: "ok" | "failed" | "skipped" | "suppressed" | "rebound" | "pending";
                ms: number;
                cached: boolean;
                messages: string[];
                repairs?: DesignRepair[];
            }
            interface DesignRepair {
                path: string;
                faces: number[];
                score: number;
                clear: boolean;
            }
            interface DesignBuiltFaceAppearance {
                indexes: number[];
                color?: string;
                metallic?: number;
                roughness?: number;
                opacity?: number;
                emissive?: string;
                emissiveStrength?: number;
            }
            interface DesignBuiltAppearance {
                color?: string;
                metallic?: number;
                roughness?: number;
                opacity?: number;
                emissive?: string;
                emissiveStrength?: number;
                edgeColor?: string;
                faces: DesignBuiltFaceAppearance[];
                edges?: DesignBuiltEdgeAppearance[];
            }
            interface DesignBuiltEdgeAppearance {
                indexes: number[];
                color?: string;
            }
            interface DesignBuiltMaterial {
                id: string;
                name?: string;
                standard?: string;
                density?: number;
                properties: Record<string, string | number | boolean>;
            }
            interface DesignBuiltPart<T> {
                id: string;
                itemKey: string;
                buildKey: string;
                name: string;
                body: string;
                shape: T;
                shapeHash: string;
                faceNames: string[][];
                properties: Record<string, string | number | boolean>;
                material?: DesignBuiltMaterial;
                appearance?: DesignBuiltAppearance;
                volume?: number;
                mass?: number;
                connectors: DesignBuiltConnector[];
                document?: string;
                parameters: Record<string, number | string>;
                sheet?: DesignBuiltSheet;
            }
            interface DesignBuiltSheet {
                record: string;
                thickness: number;
                bends: number;
                gauge?: string;
            }
            interface DesignBuiltConnector {
                id: string;
                frame: Base.Frame;
            }
            interface DesignBuiltComponent {
                path: string;
                name: string;
                parent?: string;
                part?: string;
                assembly?: boolean;
                matrix: Base.TransformMatrix;
                world: Base.TransformMatrix;
                properties: Record<string, string | number | boolean>;
            }
            interface DesignBuiltJoint {
                path: string;
                type: DesignJointType;
                component: string;
                to?: string;
                angle: number;
                offset: number;
                limits: {
                    angle?: [
                        number,
                        number
                    ];
                    offset?: [
                        number,
                        number
                    ];
                };
                frame: Base.Frame;
            }
            interface DesignBomLine {
                part: string;
                name: string;
                quantity: number;
                properties: Record<string, string | number | boolean>;
            }
            interface DesignSuppliedOutcome<T> {
                hash: string;
                shape: T;
                names?: string[][];
                roles?: Record<string, number[]>;
                sheet?: string;
            }
            interface DesignPendingScript<T> {
                id: string;
                path: string;
                script: string;
                hash: string;
                inputs: Record<string, T | number | number[] | unknown>;
            }
            interface DesignBuildResult<T> {
                parts: DesignBuiltPart<T>[];
                report: DesignFeatureReport[];
                issues: DesignIssue[];
                configuration?: string;
                parameters: Record<string, number | string>;
                components?: DesignBuiltComponent[];
                joints?: DesignBuiltJoint[];
                bom?: DesignBomLine[];
                structure?: AssemblyStructureDef<T>;
                properties?: Record<string, string | number | boolean>;
                units: Required<DesignUnits>;
                up: "y" | "z";
                pending?: DesignPendingScript<T>[];
                sketches?: DesignBuiltSketch<T>[];
            }
            interface DesignBuiltSketch<T> {
                id: string;
                shape: T;
                face: boolean;
                frame: Base.Frame;
                commands: (string | null)[];
            }
            interface DesignClash {
                components: [
                    string,
                    string
                ];
                distance: number;
                volume: number;
                pointA: Base.Point3;
                pointB: Base.Point3;
                joined: boolean;
            }
            type DesignNumber = number | string;
            interface DesignExpression {
                expr: string;
            }
            type DesignText = string | DesignExpression;
            interface DesignExtensible {
                extras?: unknown;
                extensions?: Record<string, unknown>;
            }
            type DesignLabel = string | Record<string, string>;
            interface DesignChoiceOption {
                value: string;
                label?: DesignLabel;
            }
            interface DesignParameter extends DesignExtensible {
                value: DesignNumber | boolean | DesignExpression;
                type?: "number" | "boolean" | "choice" | "text";
                unit?: "mm" | "cm" | "m" | "in" | "deg" | "none";
                min?: number;
                max?: number;
                step?: number;
                options?: DesignChoiceOption[];
                label?: DesignLabel;
                description?: DesignLabel;
                group?: string;
            }
            interface DesignConfiguration extends DesignExtensible {
                id: string;
                name?: DesignLabel;
                values: Record<string, DesignNumber | boolean | DesignExpression>;
            }
            interface DesignFunction extends DesignExtensible {
                args: string[];
                expr: string;
                description?: DesignLabel;
            }
            interface DesignFeatureBase extends DesignExtensible {
                id: string;
                name?: string;
                suppressed?: boolean | DesignNumber;
            }
            type DesignPoint = [
                DesignNumber,
                DesignNumber,
                DesignNumber
            ];
            type DesignExpressions<T> = T extends number ? DesignNumber : T extends object ? {
                [K in keyof T]: DesignExpressions<T[K]>;
            } : T;
            interface DesignCircleCommand {
                type: "circle";
                id?: string;
                centre: [
                    DesignNumber,
                    DesignNumber
                ];
                radius: DesignNumber;
            }
            interface DesignGearCommand {
                type: "gear";
                id?: string;
                internal?: boolean;
                centre: [
                    DesignNumber,
                    DesignNumber
                ];
                module: DesignNumber;
                teeth: DesignNumber;
                pressureAngle?: DesignNumber;
                profileShift?: DesignNumber;
                backlash?: DesignNumber;
                addendum?: DesignNumber;
                dedendum?: DesignNumber;
                rootFillet?: DesignNumber;
                rotation?: DesignNumber;
            }
            interface DesignRackCommand {
                type: "rack";
                id?: string;
                start: [
                    DesignNumber,
                    DesignNumber
                ];
                angle?: DesignNumber;
                module: DesignNumber;
                teeth: DesignNumber;
                pressureAngle?: DesignNumber;
                backlash?: DesignNumber;
                addendum?: DesignNumber;
                dedendum?: DesignNumber;
                rootFillet?: DesignNumber;
                height?: DesignNumber;
            }
            type DesignPenCommand = DesignExpressions<SketchCommand> | DesignCircleCommand | DesignGearCommand | DesignRackCommand;
            interface DesignLoop {
                start?: [
                    DesignNumber,
                    DesignNumber
                ];
                pen: DesignPenCommand[];
            }
            interface DesignFrame {
                origin: DesignPoint;
                normal: DesignPoint;
                direction: DesignPoint;
            }
            interface DesignFilter {
                select: string;
                [input: string]: unknown;
            }
            interface DesignCopy {
                of: string;
                index: number | "all";
            }
            interface DesignFaceReference {
                of: string;
                role: string;
                from?: string;
                copy?: DesignCopy | DesignCopy[];
                filter?: DesignFilter;
                count?: number;
                hint?: DesignReferenceHint;
            }
            interface DesignReferenceHint {
                v: 1;
                box: DesignHintBox;
                faces: DesignFaceHint[];
            }
            interface DesignHintBox {
                min: [
                    number,
                    number,
                    number
                ];
                max: [
                    number,
                    number,
                    number
                ];
            }
            interface DesignFaceHint {
                type: string;
                area: number;
                centre: [
                    number,
                    number,
                    number
                ];
                normal: [
                    number,
                    number,
                    number
                ];
                neighbours: string[];
            }
            interface DesignEdgeReference {
                between: [
                    DesignFaceReference,
                    DesignFaceReference
                ];
                filter?: DesignFilter;
                count: number;
            }
            type DesignJoin = "add" | "cut" | "intersect";
            type DesignSketchPlacement = {
                plane: "XY" | "XZ" | "YZ";
                offset?: DesignNumber;
            } | {
                frame: DesignFrame;
            } | {
                face: DesignFaceReference;
                origin?: DesignPoint;
                direction?: DesignPoint;
            };
            interface DesignSketchFeature extends DesignFeatureBase {
                type: "sketch";
                on: DesignSketchPlacement;
                start?: [
                    DesignNumber,
                    DesignNumber
                ];
                pen?: DesignPenCommand[];
                loops?: DesignLoop[];
                face?: boolean;
            }
            interface DesignExtrudeFeature extends DesignFeatureBase {
                type: "extrude";
                profile: string;
                distance: DesignNumber;
                direction?: DesignPoint;
                body?: string;
                join?: DesignJoin;
            }
            interface DesignRevolveFeature extends DesignFeatureBase {
                type: "revolve";
                profile: string;
                axis: {
                    origin: DesignPoint;
                    direction: DesignPoint;
                };
                angle?: DesignNumber;
                body?: string;
                join?: DesignJoin;
            }
            interface DesignBooleanFeature extends DesignFeatureBase {
                type: "boolean";
                operation: "union" | "difference" | "intersection";
                body: string;
                tools: string[];
            }
            interface DesignFilletFeature extends DesignFeatureBase {
                type: "fillet";
                body: string;
                edges: DesignEdgeReference;
                radius: DesignNumber;
            }
            interface DesignChamferFeature extends DesignFeatureBase {
                type: "chamfer";
                body: string;
                edges: DesignEdgeReference;
                distance: DesignNumber;
            }
            interface DesignLinearPatternFeature extends DesignFeatureBase {
                type: "linearPattern";
                body: string;
                direction: DesignPoint;
                spacing: DesignNumber;
                count: DesignNumber;
            }
            interface DesignPolarPatternFeature extends DesignFeatureBase {
                type: "polarPattern";
                body: string;
                axis: {
                    origin: DesignPoint;
                    direction: DesignPoint;
                };
                count: DesignNumber;
                angle?: DesignNumber;
            }
            interface DesignMirrorFeature extends DesignFeatureBase {
                type: "mirror";
                body: string;
                plane: {
                    origin: DesignPoint;
                    normal: DesignPoint;
                };
                keepOriginal?: boolean;
            }
            interface DesignTransformFeature extends DesignFeatureBase {
                type: "transform";
                body: string;
                translate?: DesignPoint;
                rotate?: DesignPoint;
                pivot?: DesignPoint;
            }
            type DesignPushPullMode = "extrude" | "offset";
            interface DesignPushPullFeature extends DesignFeatureBase {
                type: "pushPull";
                body: string;
                face: DesignFaceReference;
                distance: DesignNumber;
                mode?: DesignPushPullMode;
            }
            interface DesignRemoveFacesFeature extends DesignFeatureBase {
                type: "removeFaces";
                body: string;
                faces: DesignFaceReference;
            }
            interface DesignSweepFeature extends DesignFeatureBase {
                type: "sweep";
                profile: string;
                path: string;
                body?: string;
                join?: DesignJoin;
            }
            interface DesignLoftFeature extends DesignFeatureBase {
                type: "loft";
                profiles: string[];
                solid?: boolean;
                body?: string;
                join?: DesignJoin;
            }
            interface DesignShellFeature extends DesignFeatureBase {
                type: "shell";
                body: string;
                thickness: DesignNumber;
                open: DesignFaceReference;
            }
            interface DesignHolePosition {
                id: string;
                x: DesignNumber;
                y: DesignNumber;
            }
            interface DesignHoleFastener {
                standard?: "iso" | "ansi";
                size: DesignText;
                series?: "UNC" | "UNF";
                fit?: "close" | "normal" | "loose" | "tapped";
                head?: "socket" | "flat";
            }
            interface DesignHoleFeature extends DesignFeatureBase {
                type: "hole";
                body: string;
                on: DesignFaceReference;
                origin?: DesignPoint;
                direction?: DesignPoint;
                at: (DesignHolePosition | [
                    DesignNumber,
                    DesignNumber
                ])[];
                diameter?: DesignNumber;
                fastener?: DesignHoleFastener;
                depth?: DesignNumber;
                tipAngle?: DesignNumber;
                counterbore?: {
                    diameter: DesignNumber;
                    depth: DesignNumber;
                };
                countersink?: {
                    diameter: DesignNumber;
                    angle: DesignNumber;
                };
            }
            interface DesignBossFeature extends DesignFeatureBase {
                type: "boss";
                profile: string;
                body: string;
                distance?: DesignNumber;
                until?: DesignFaceReference;
            }
            interface DesignPocketFeature extends DesignFeatureBase {
                type: "pocket";
                profile: string;
                body: string;
                distance?: DesignNumber;
                until?: DesignFaceReference;
                through?: boolean;
            }
            interface DesignMachiningFeatureBase extends DesignFeatureBase {
                body: string;
                on: DesignFaceReference;
                at?: DesignNumber;
                flip?: boolean;
            }
            interface DesignKeywayFeature extends DesignMachiningFeatureBase {
                type: "keyway";
                standard?: "din" | "ansi";
                length: DesignNumber;
                angle?: DesignNumber;
            }
            interface DesignFlatFeature extends DesignMachiningFeatureBase {
                type: "flat";
                length: DesignNumber;
                depth: DesignNumber;
                angle?: DesignNumber;
            }
            interface DesignRingGrooveFeature extends DesignMachiningFeatureBase {
                type: "ringGroove";
                standard?: "din" | "ansi";
            }
            interface DesignKnurlFeature extends DesignMachiningFeatureBase {
                type: "knurl";
                standard?: "din" | "ansi";
                length: DesignNumber;
                pitch?: DesignNumber;
                diametralPitch?: DesignNumber;
                pattern?: "straight" | "left" | "right" | "diamond";
            }
            interface DesignSplineFeature extends DesignMachiningFeatureBase {
                type: "spline";
                standard?: "din" | "ansi";
                length: DesignNumber;
                module?: DesignNumber;
                diameter?: DesignNumber;
                pitch?: DesignText;
                teeth?: DesignNumber;
            }
            interface DesignThreadFeature extends DesignMachiningFeatureBase {
                type: "thread";
                standard?: "iso" | "ansi";
                length: DesignNumber;
                size?: DesignText;
                pitch?: DesignNumber;
                series?: "UNC" | "UNF";
                threadsPerInch?: DesignNumber;
            }
            interface DesignImportFeature extends DesignFeatureBase {
                type: "import";
                asset: string;
                format?: "brep" | "brep-binary" | "step" | "iges";
                child?: number;
            }
            interface DesignOperationFeature extends DesignFeatureBase {
                type: "operation";
                operation: string;
                params: Record<string, unknown>;
                body?: string;
            }
            interface DesignScriptFeature extends DesignFeatureBase {
                type: "script";
                script: string;
                params?: Record<string, unknown>;
                body?: string;
            }
            type DesignFeature = DesignSketchFeature | DesignExtrudeFeature | DesignRevolveFeature | DesignBooleanFeature | DesignFilletFeature | DesignChamferFeature | DesignLinearPatternFeature | DesignPolarPatternFeature | DesignMirrorFeature | DesignTransformFeature | DesignPushPullFeature | DesignRemoveFacesFeature | DesignSweepFeature | DesignLoftFeature | DesignShellFeature | DesignHoleFeature | DesignBossFeature | DesignPocketFeature | DesignKeywayFeature | DesignFlatFeature | DesignRingGrooveFeature | DesignKnurlFeature | DesignSplineFeature | DesignThreadFeature | DesignImportFeature | DesignOperationFeature | DesignScriptFeature | DesignSheetPlateFeature | DesignSheetContourFeature | DesignSheetLoftFeature | DesignSheetSweepFeature | DesignSheetFlangeFeature | DesignSheetHemFeature | DesignSheetBendFeature | DesignSheetLanceFeature | DesignSheetJoinFeature | DesignSheetCloseCornerFeature | DesignSheetRipFeature | DesignSheetTabFeature | DesignSheetCutFeature | DesignSheetRoundCornersFeature | DesignSheetFormFeature | DesignSheetGussetFeature;
            interface DesignAppearance {
                color?: DesignText;
                metallic?: DesignNumber;
                roughness?: DesignNumber;
                opacity?: DesignNumber;
                emissive?: DesignText;
                emissiveStrength?: DesignNumber;
                edgeColor?: DesignText;
                faces?: DesignFaceAppearance[];
                edges?: DesignEdgeAppearance[];
            }
            interface DesignEdgeAppearance {
                edges: DesignEdgeReference;
                color?: DesignText;
            }
            interface DesignFaceAppearance {
                faces: DesignFaceReference;
                color?: DesignText;
                metallic?: DesignNumber;
                roughness?: DesignNumber;
                opacity?: DesignNumber;
                emissive?: DesignText;
                emissiveStrength?: DesignNumber;
            }
            type DesignPropertyValue = string | number | boolean | DesignExpression;
            type DesignProperties = Record<string, DesignPropertyValue>;
            interface DesignMaterial extends DesignExtensible {
                id: string;
                name?: string;
                density?: DesignNumber;
                standard?: string;
                appearance?: DesignAppearance;
                properties?: DesignProperties;
                sheet?: DesignSheetSettings;
            }
            interface DesignPart extends DesignExtensible {
                id: string;
                name?: string;
                body: string;
                material?: DesignText;
                appearance?: DesignAppearance;
                properties?: DesignProperties;
                connectors?: DesignConnector[];
            }
            interface DesignConnector extends DesignExtensible {
                id: string;
                on: DesignFaceReference;
                origin?: DesignPoint;
                axis?: DesignFaceReference;
                centre?: DesignEdgeReference;
                direction?: DesignPoint;
            }
            interface DesignAsset extends DesignExtensible {
                id: string;
                uri: string;
                sha256?: string;
                mediaType?: string;
            }
            interface DesignUnits {
                length?: "mm" | "cm" | "m" | "in";
                angle?: "deg";
            }
            interface DesignMeta {
                name?: string;
                description?: string;
                authors?: string[];
                license?: string;
                generator?: string;
                revision?: string;
            }
            interface DesignApis {
                occt?: 1;
            }
            interface DesignPartDocument extends DesignExtensible {
                $schema?: string;
                schemaVersion: 1;
                kind?: "part";
                id?: string;
                units?: DesignUnits;
                up?: "y" | "z";
                meta?: DesignMeta;
                requires?: string[];
                apis?: DesignApis;
                parameters?: Record<string, DesignNumber | boolean | DesignParameter>;
                configurations?: DesignConfiguration[];
                functions?: Record<string, DesignFunction>;
                sheet?: DesignSheetSettings;
                features: DesignFeature[];
                parts?: DesignPart[];
                materials?: DesignMaterial[];
                assets?: DesignAsset[];
            }
            interface DesignComponentSource {
                document: string;
                version?: string;
                part?: string;
                configuration?: string;
                parameters?: Record<string, DesignNumber | boolean | DesignExpression>;
            }
            type DesignJointType = "fastened" | "revolute" | "slider" | "cylindrical";
            interface DesignJointLimits {
                angle?: [
                    DesignNumber,
                    DesignNumber
                ];
                offset?: [
                    DesignNumber,
                    DesignNumber
                ];
            }
            interface DesignJoint extends DesignExtensible {
                id: string;
                type: DesignJointType;
                component: string;
                connector: string;
                to: {
                    component: string;
                    connector: string;
                } | {
                    frame: DesignFrame;
                };
                flip?: boolean;
                angle?: DesignNumber;
                offset?: DesignNumber;
                limits?: DesignJointLimits;
            }
            interface DesignReplicate {
                connector: string;
                to: {
                    component: string;
                    connector: string;
                };
                flip?: boolean;
                angle?: DesignNumber;
                offset?: DesignNumber;
            }
            interface DesignAxis {
                origin: DesignPoint;
                direction: DesignPoint;
            }
            interface DesignPolarComponentPattern {
                axis: DesignAxis;
                count: DesignNumber;
                angle?: DesignNumber;
                start?: DesignNumber;
            }
            interface DesignHelicalComponentPattern {
                axis: DesignAxis;
                count: DesignNumber;
                angle: DesignNumber;
                rise: DesignNumber;
                start?: DesignNumber;
            }
            interface DesignLinearComponentPattern {
                direction: DesignPoint;
                spacing: DesignNumber;
                count: DesignNumber;
            }
            type DesignComponentPattern = {
                polar: DesignPolarComponentPattern;
            } | {
                helical: DesignHelicalComponentPattern;
            } | {
                linear: DesignLinearComponentPattern;
            };
            interface DesignComponent extends DesignExtensible {
                id: string;
                name?: string;
                source: DesignComponentSource;
                at?: DesignFrame;
                replicate?: DesignReplicate;
                pattern?: DesignComponentPattern;
                suppressed?: boolean | DesignNumber;
                properties?: DesignProperties;
            }
            interface DesignAssemblyDocument extends DesignExtensible {
                $schema?: string;
                schemaVersion: 1;
                kind: "assembly";
                id?: string;
                units?: DesignUnits;
                up?: "y" | "z";
                meta?: DesignMeta;
                requires?: string[];
                parameters?: Record<string, DesignNumber | boolean | DesignParameter>;
                configurations?: DesignConfiguration[];
                functions?: Record<string, DesignFunction>;
                components: DesignComponent[];
                joints?: DesignJoint[];
                connectors?: DesignAssemblyConnector[];
                properties?: DesignProperties;
            }
            interface DesignAssemblyConnector extends DesignExtensible {
                id: string;
                component: string;
                connector: string;
            }
            type DesignDocument = DesignPartDocument | DesignAssemblyDocument;
            interface DesignFromStepAsset {
                id: string;
                uri: string;
                sha256: string;
                mediaType: string;
                data: Uint8Array;
            }
            interface DesignFromStepReport {
                parts: number;
                assemblies: number;
                components: number;
                notes: string[];
            }
            interface DesignFromStep {
                root: string;
                documents: DesignDocument[];
                assets: DesignFromStepAsset[];
                report: DesignFromStepReport;
            }
            interface DesignProbeAttempt {
                value: number;
                builds: boolean;
                ms: number;
                message?: string;
            }
            interface DesignFilletProbe {
                feature: string;
                type: "fillet" | "chamfer";
                between: [
                    number[],
                    number[]
                ];
                edges: EdgeSignature[];
                count: number;
                value?: number;
                builds: boolean;
                largest?: number;
                smallestFailing?: number;
                attempts: DesignProbeAttempt[];
                messages: string[];
            }
            interface DesignReferenceFound {
                reference?: DesignFaceReference | DesignEdgeReference;
                refused?: string;
                nudged: string[];
                lost: string[];
            }
            interface DesignSectionSourcePart<T> {
                id: string;
                shape: T;
                shapeHash: string;
                appearance?: DesignBuiltAppearance | undefined;
            }
            interface DesignSectionSourceComponent {
                path: string;
                part?: string | undefined;
                world: Base.TransformMatrix;
            }
            interface DesignSectionSource<T> {
                parts: DesignSectionSourcePart<T>[];
                components?: DesignSectionSourceComponent[] | undefined;
            }
            type DesignSectionKind = "cap" | "piece" | "whole";
            interface DesignSectionPart<T> {
                id: string;
                kind: DesignSectionKind;
                from: string;
                shape: T;
                shapeHash: string;
                appearance?: DesignBuiltAppearance;
                area?: number;
                volume?: number;
            }
            interface DesignSectionComponent {
                path: string;
                part: string;
                world: Base.TransformMatrix;
            }
            interface DesignSection<T> {
                frame: Base.Frame;
                parts: DesignSectionPart<T>[];
                components?: DesignSectionComponent[];
            }
            interface DesignSheetBendTableRow {
                thickness?: DesignNumber;
                radius?: DesignNumber;
                angle?: DesignNumber;
                gives?: "kFactor" | "allowance" | "deduction";
                value?: DesignNumber;
            }
            interface DesignSheetSettings {
                thickness?: DesignNumber;
                bendRadius?: DesignNumber;
                kFactor?: DesignNumber;
                bendTable?: DesignSheetBendTableRow[];
                relief?: "rectangular" | "obround" | "tear" | "none";
                reliefWidth?: DesignNumber;
                reliefDepth?: DesignNumber;
                cornerRelief?: "bendRegion" | "circular" | "square";
                cornerReliefSize?: DesignNumber;
                minimumFlange?: DesignNumber;
                minimumRadius?: DesignNumber;
            }
            interface DesignSheetStartBase extends DesignFeatureBase, DesignSheetSettings {
                gauge?: DesignText;
            }
            interface DesignSheetPlateFeature extends DesignSheetStartBase {
                type: "sheetPlate";
                profile: string;
                side?: "back" | "front" | "centered";
            }
            interface DesignSheetContourFeature extends DesignSheetStartBase {
                type: "sheetContour";
                profile: string;
                direction?: DesignPoint;
                length?: DesignNumber;
                side?: "left" | "right" | "centered";
                symmetric?: boolean;
            }
            interface DesignSheetLoftFeature extends DesignSheetStartBase {
                type: "sheetLoft";
                profiles: [
                    string,
                    string
                ];
                side?: "inside" | "outside" | "centered";
                method?: "bent" | "formed";
                facetsPerBend?: DesignNumber;
                gap?: DesignNumber;
                filletRadius?: DesignNumber;
            }
            interface DesignSheetSweepFeature extends DesignSheetStartBase {
                type: "sheetSweep";
                profile: string;
                path: string;
                side?: "left" | "right" | "centered";
                gap?: DesignNumber;
            }
            interface DesignSheetFlangeSegment {
                angle?: DesignNumber;
                length?: DesignNumber;
                bendRadius?: DesignNumber;
            }
            interface DesignSheetFlangeFeature extends DesignFeatureBase {
                type: "sheetFlange";
                body: string;
                edges: DesignEdgeReference;
                angle?: DesignNumber;
                length?: DesignNumber;
                direction?: "up" | "down";
                lengthReference?: "outerSharp" | "innerSharp" | "tangent";
                position?: "materialInside" | "materialOutside" | "bendOutside";
                extentStart?: DesignNumber;
                extentEnd?: DesignNumber;
                startSideAngle?: DesignNumber;
                startSideOffset?: DesignNumber;
                endSideAngle?: DesignNumber;
                endSideOffset?: DesignNumber;
                taperFrom?: "tangent" | "edge";
                profile?: DesignSheetFlangeSegment[];
                outline?: string;
                bendRadius?: DesignNumber;
                kFactor?: DesignNumber;
                relief?: "rectangular" | "obround" | "tear" | "none";
                reliefWidth?: DesignNumber;
                reliefDepth?: DesignNumber;
                startCornerRelief?: "bendRegion" | "circular" | "square";
                startCornerReliefSize?: DesignNumber;
                endCornerRelief?: "bendRegion" | "circular" | "square";
                endCornerReliefSize?: DesignNumber;
                gap?: DesignNumber;
                cornerRelief?: "bendRegion" | "circular" | "square";
                cornerReliefSize?: DesignNumber;
            }
            interface DesignSheetHemFeature extends DesignFeatureBase {
                type: "sheetHem";
                body: string;
                edge: DesignEdgeReference;
                style?: "closed" | "open" | "teardrop" | "rolled" | "double";
                length?: DesignNumber;
                direction?: "up" | "down";
                position?: "inside" | "outside";
                gap?: DesignNumber;
                radius?: DesignNumber;
                angle?: DesignNumber;
                extentStart?: DesignNumber;
                extentEnd?: DesignNumber;
                kFactor?: DesignNumber;
                relief?: "rectangular" | "obround" | "tear" | "none";
                reliefWidth?: DesignNumber;
                reliefDepth?: DesignNumber;
                startCornerRelief?: "bendRegion" | "circular" | "square";
                startCornerReliefSize?: DesignNumber;
                endCornerRelief?: "bendRegion" | "circular" | "square";
                endCornerReliefSize?: DesignNumber;
            }
            interface DesignSheetBendFeature extends DesignFeatureBase {
                type: "sheetBend";
                body: string;
                face: DesignFaceReference;
                line: [
                    DesignPoint,
                    DesignPoint
                ];
                angle?: DesignNumber;
                direction?: "up" | "down";
                position?: "centerline" | "bendOutside";
                fixed?: "left" | "right";
                offset?: DesignNumber;
                bendRadius?: DesignNumber;
                kFactor?: DesignNumber;
            }
            interface DesignSheetLanceFeature extends DesignFeatureBase {
                type: "sheetLance";
                body: string;
                face: DesignFaceReference;
                line: [
                    DesignPoint,
                    DesignPoint
                ];
                depth?: DesignNumber;
                angle?: DesignNumber;
                direction?: "up" | "down";
                position?: "centerline" | "bendOutside";
                fixed?: "left" | "right";
                kerf?: DesignNumber;
                bendRadius?: DesignNumber;
                kFactor?: DesignNumber;
            }
            interface DesignSheetJoinFeature extends DesignFeatureBase {
                type: "sheetJoin";
                body: string;
                edge: DesignEdgeReference;
                to: DesignSheetJoinTarget;
                bendRadius?: DesignNumber;
                endRadius?: DesignNumber;
                kFactor?: DesignNumber;
                relief?: "rectangular" | "obround" | "tear" | "none";
                reliefWidth?: DesignNumber;
                reliefDepth?: DesignNumber;
            }
            interface DesignSheetJoinTarget {
                body: string;
                edge: DesignEdgeReference;
            }
            interface DesignSheetCloseCornerFeature extends DesignFeatureBase {
                type: "sheetCloseCorner";
                body: string;
                ends: [
                    DesignFaceReference,
                    DesignFaceReference
                ];
                kind?: "overlap" | "underlap" | "butt";
                gap?: DesignNumber;
            }
            interface DesignSheetRipFeature extends DesignFeatureBase {
                type: "sheetRip";
                body: string;
                face?: DesignFaceReference;
                line?: [
                    DesignPoint,
                    DesignPoint
                ];
                edge?: DesignEdgeReference;
                gap?: DesignNumber;
            }
            interface DesignSheetTabFeature extends DesignFeatureBase {
                type: "sheetTab";
                body: string;
                face: DesignFaceReference;
                profile: string;
            }
            interface DesignSheetCutFeature extends DesignFeatureBase {
                type: "sheetCut";
                body: string;
                face: DesignFaceReference;
                profile: string;
                depth?: DesignNumber;
            }
            interface DesignSheetRoundCornersFeature extends DesignFeatureBase {
                type: "sheetRoundCorners";
                body: string;
                face: DesignFaceReference;
                size?: DesignNumber;
                kind?: "all" | "convex" | "concave";
                corners?: (DesignPoint | DesignEdgeReference)[];
                style?: "round" | "bevel";
            }
            interface DesignSheetFormFeature extends DesignFeatureBase {
                type: "sheetForm";
                body: string;
                face: DesignFaceReference;
                kind?: "dimple" | "louver" | "bridge" | "extrudedHole" | "emboss" | "bead";
                points?: DesignPoint[];
                profile?: string;
                along?: DesignPoint;
                direction?: "up" | "down";
                length?: DesignNumber;
                width?: DesignNumber;
                height?: DesignNumber;
                depth?: DesignNumber;
                diameter?: DesignNumber;
                draft?: DesignNumber;
                angle?: DesignNumber;
                kerf?: DesignNumber;
                bendRadius?: DesignNumber;
                kFactor?: DesignNumber;
            }
            interface DesignSheetGussetFeature extends DesignFeatureBase {
                type: "sheetGusset";
                body: string;
                across: DesignFaceReference;
                positions: DesignNumber[];
                width?: DesignNumber;
                depth?: DesignNumber;
                bendRadius?: DesignNumber;
            }
            interface PrincipalFrame {
                frame: Base.Frame;
                moments: Base.Vector3;
            }
            interface OrientedBoundingBox {
                frame: Base.Frame;
                halfSizes: Base.Vector3;
            }
            type CurveTypeName = "line" | "circle" | "ellipse" | "hyperbola" | "parabola" | "bezier" | "bspline" | "offset" | "other";
            type SurfaceTypeName = "plane" | "cylinder" | "cone" | "sphere" | "torus" | "bezier" | "bspline" | "revolution" | "extrusion" | "offset" | "other";
            interface EdgeDebugInfo {
                valid: boolean;
                type?: CurveTypeName | undefined;
                firstParameter?: number | undefined;
                lastParameter?: number | undefined;
                closed?: boolean | undefined;
                periodic?: boolean | undefined;
                period?: number | undefined;
                length?: number | undefined;
                isLinear?: boolean | undefined;
                isCircular?: boolean | undefined;
                degree?: number | undefined;
                nbPoles?: number | undefined;
                nbKnots?: number | undefined;
                rational?: boolean | undefined;
                start?: Base.Point3 | undefined;
                end?: Base.Point3 | undefined;
            }
            interface WireDebugInfo {
                valid: boolean;
                nbEdges: number;
                closed: boolean;
                totalLength: number;
                edges: EdgeDebugInfo[];
            }
            interface ShellDebugInfo {
                valid: boolean;
                nbFaces: number;
                nbEdges: number;
                area: number;
                faces: FaceDebugInfo[];
            }
            interface SolidDebugInfo {
                valid: boolean;
                nbFaces: number;
                nbEdges: number;
                area: number;
                volume: number;
                faces: FaceDebugInfo[];
            }
            interface FaceDebugInfo {
                valid: boolean;
                type?: SurfaceTypeName | undefined;
                uMin?: number | undefined;
                uMax?: number | undefined;
                vMin?: number | undefined;
                vMax?: number | undefined;
                uClosed?: boolean | undefined;
                vClosed?: boolean | undefined;
                uPeriodic?: boolean | undefined;
                vPeriodic?: boolean | undefined;
                isPlanar?: boolean | undefined;
                uDegree?: number | undefined;
                vDegree?: number | undefined;
                nbUPoles?: number | undefined;
                nbVPoles?: number | undefined;
                nbUKnots?: number | undefined;
                nbVKnots?: number | undefined;
                uRational?: boolean | undefined;
                vRational?: boolean | undefined;
                area?: number | undefined;
                reversed?: boolean | undefined;
                nbWires?: number | undefined;
                nbEdges?: number | undefined;
            }
            interface ShapeHistory {
                faces: number[][];
                edges: number[][];
                facesFromFaces: number[][];
                edgesFromFaces: number[][];
                facesFromEdges: number[][];
                facesFromVertices: number[][];
                edgesFromVertices: number[][];
                firstFaces: number[];
                lastFaces: number[];
            }
            interface ShapeWithHistory<T> {
                shape: T;
                history: ShapeHistory;
            }
            interface ShapeWithHistories<T> {
                shape: T;
                histories: ShapeHistory[];
            }
            type DocumentAnnotationKind = "dimension" | "tolerance" | "datum";
            interface DocumentAnnotations {
                annotations: DocumentAnnotation[];
                views: DocumentSavedView[];
                leftOut: DocumentAnnotationsLeftOut;
            }
            interface DocumentAnnotation {
                label: string;
                kind: DocumentAnnotationKind;
                type: string;
                name: string;
                value: number;
                attached: number;
                product?: number | undefined;
                instance?: number | undefined;
                plane?: DocumentAnnotationPlane | undefined;
                textPoint?: Base.Point3 | undefined;
                lines: Base.Point3[][];
                fills: Base.Point3[][];
                facing?: Base.Vector3 | undefined;
            }
            interface DocumentAnnotationPlane {
                origin: Base.Point3;
                normal: Base.Vector3;
                direction: Base.Vector3;
            }
            interface DocumentSavedView {
                label: string;
                name: string;
                isParallel: boolean;
                eye: Base.Point3;
                direction: Base.Vector3;
                up: Base.Vector3;
                width: number;
                height: number;
                annotations: string[];
            }
            interface DocumentAnnotationsLeftOut {
                annotations: number;
                views: number;
            }
            interface ObjFiles {
                obj: string;
                mtl: string;
            }
            interface DocumentPmi {
                dimensions: PmiDimension[];
                tolerances: PmiTolerance[];
                datums: PmiDatum[];
            }
            interface PmiDimension {
                label: string;
                type: string;
                name: string;
                value: number;
                upperTolerance?: number | undefined;
                lowerTolerance?: number | undefined;
                lowerBound?: number | undefined;
                upperBound?: number | undefined;
                shapes: string[];
                otherShapes: string[];
                shapeRefs: Inputs.OCCT.PmiShapeDto[];
                otherShapeRefs: Inputs.OCCT.PmiShapeDto[];
            }
            interface PmiTolerance {
                label: string;
                type: string;
                name: string;
                value: number;
                shapes: string[];
                datums: string[];
                shapeRefs: Inputs.OCCT.PmiShapeDto[];
                datumLetters: string[];
                diameterZone: boolean;
                material: Inputs.OCCT.pmiMaterialConditionEnum;
            }
            interface PmiDatum {
                label: string;
                name: string;
                shapes: string[];
                letter: string;
                shapeRefs: Inputs.OCCT.PmiShapeDto[];
            }
            declare class ShapeWithId<U> {
                id: string;
                shape: U;
            }
            declare class ObjectDefinition<M, U> {
                compound?: U | undefined;
                shapes?: ShapeWithId<U>[] | undefined;
                data?: M | undefined;
            }
            interface ShapeWithRoles<T> {
                shape: T;
                roles: Record<string, number[]>;
                frames: Record<string, Base.Frame>;
            }
            interface PlanarThickenedFace {
                face: number;
                thickness: number;
                mitres: number;
                squareCuts: number;
                walls: number;
                tunnels: number;
                closedHoles: number[];
            }
            interface PlanarThickeningReport {
                faces: PlanarThickenedFace[];
                openCorners: number;
                tolerance: number;
            }
            interface ShapeWithPlanarThickeningReport<T> {
                shape: T;
                report: PlanarThickeningReport;
            }
            interface ValidityFault {
                type: OCCT.shapeTypeEnum;
                index: number;
                statuses: string[];
            }
            interface ValidityReport {
                isValid: boolean;
                faults: ValidityFault[];
                minTolerance: number;
                maxTolerance: number;
                averageTolerance: number;
            }
            interface FreeBoundaries<T> {
                closed: T;
                open: T;
            }
            interface SewReport<T> {
                shape: T;
                freeEdges: T;
                freeEdgeCount: number;
                multipleEdgeCount: number;
                contiguousEdgeCount: number;
                degeneratedCount: number;
            }
            interface SplitByFrameResult<T> {
                front: T;
                back: T;
            }
            interface HiddenLinesResult<T> {
                visible: T;
                hidden: T;
            }
            interface HiddenLinesByKindResult<T> {
                sharp: T;
                outline: T;
                smooth: T;
                hiddenSharp: T;
                hiddenOutline: T;
                hiddenSmooth: T;
            }
            interface HatchedSection<T> {
                frame: Base.Frame;
                shapes: HatchedSectionShape<T>[];
            }
            interface HatchedSectionShape<T> {
                angle: number;
                caps: HatchedSectionCap<T>[];
            }
            interface HatchedSectionCap<T> {
                face: T;
                lines: T;
                hatch: IO.DrawingHatchDto;
            }
            interface SheetPart<T> extends ShapeWithRoles<T> {
                shape: T;
                roles: Record<string, number[]>;
                frames: Record<string, Base.Frame>;
                record: string;
                appearance?: DesignBuiltAppearance;
            }
            interface SheetCheckReport {
                isSheet: boolean;
                problems: string[];
                warnings: string[];
            }
            interface SheetRecordFaces {
                inside: number[];
                outside: number[];
            }
            interface SheetRecordRegion {
                id: string;
                feature: string;
                frame: Base.Frame;
                faces: SheetRecordFaces;
            }
            interface SheetRecordAxis {
                origin: Base.Point3;
                direction: Base.Vector3;
            }
            interface SheetRecordBendFaces {
                inner: number[];
                outer: number[];
                ends: number[];
            }
            interface SheetRecordAllowance {
                kFactor: number;
            }
            interface SheetRecordBend {
                id: string;
                feature: string;
                regions: [
                    string,
                    string
                ];
                axis: SheetRecordAxis;
                span: [
                    number,
                    number
                ];
                angle: number;
                direction: "up" | "down";
                innerRadius: number;
                innerRadiusEnd?: number;
                ends: [
                    "square" | "helical",
                    "square" | "helical"
                ];
                faces: SheetRecordBendFaces;
                allowance?: SheetRecordAllowance;
            }
            interface SheetRecordSeam {
                id: string;
                feature: string;
                kind: "rip" | "butt" | "overlap" | "underlap";
                regions: [
                    string,
                    string
                ];
                gap: number;
            }
            interface SheetRecordForm {
                id: string;
                feature: string;
                kind: string;
                at: Base.Frame;
                faces: number[];
            }
            type SheetRecordSegment = [
                Base.Point3,
                Base.Point3
            ] | [
                Base.Point3,
                Base.Point3,
                Base.Point3
            ];
            interface SheetRecordFormed {
                id: string;
                feature: string;
                faces: SheetRecordFaces;
                profiles: [
                    SheetRecordSegment[],
                    SheetRecordSegment[]
                ];
            }
            interface SheetRecord {
                version: number;
                thickness: number;
                settings: Record<string, unknown>;
                regions: SheetRecordRegion[];
                bends: SheetRecordBend[];
                seams: SheetRecordSeam[];
                forms: SheetRecordForm[];
                formed?: SheetRecordFormed[];
            }
            interface SketchLineCommand {
                type: "line";
                id?: string;
                to: Base.Point2;
                relative?: boolean;
            }
            interface SketchHLineCommand {
                type: "hLine";
                id?: string;
                length: number;
            }
            interface SketchVLineCommand {
                type: "vLine";
                id?: string;
                length: number;
            }
            interface SketchPolarLineCommand {
                type: "polarLine";
                id?: string;
                length: number;
                angle: number;
            }
            interface SketchTangentLineCommand {
                type: "tangentLine";
                id?: string;
                length: number;
            }
            interface SketchThreePointArcCommand {
                type: "threePointArc";
                id?: string;
                through: Base.Point2;
                to: Base.Point2;
                relative?: boolean;
            }
            interface SketchTangentArcCommand {
                type: "tangentArc";
                id?: string;
                to: Base.Point2;
                relative?: boolean;
            }
            interface SketchSagittaArcCommand {
                type: "sagittaArc";
                id?: string;
                to: Base.Point2;
                sagitta: number;
                relative?: boolean;
            }
            interface SketchBulgeArcCommand {
                type: "bulgeArc";
                id?: string;
                to: Base.Point2;
                bulge: number;
                relative?: boolean;
            }
            interface SketchQuadraticCommand {
                type: "quadratic";
                id?: string;
                control: Base.Point2;
                to: Base.Point2;
                relative?: boolean;
            }
            interface SketchCubicCommand {
                type: "cubic";
                id?: string;
                control1: Base.Point2;
                control2: Base.Point2;
                to: Base.Point2;
                relative?: boolean;
            }
            interface SketchCloseCommand {
                type: "close";
                id?: string;
            }
            interface SketchFilletCornerCommand {
                type: "filletCorner";
                id?: string;
                radius: number;
            }
            interface SketchChamferCornerCommand {
                type: "chamferCorner";
                id?: string;
                distance: number;
            }
            type SketchCommand = SketchLineCommand | SketchHLineCommand | SketchVLineCommand | SketchPolarLineCommand | SketchTangentLineCommand | SketchThreePointArcCommand | SketchTangentArcCommand | SketchSagittaArcCommand | SketchBulgeArcCommand | SketchQuadraticCommand | SketchCubicCommand | SketchCloseCommand | SketchFilletCornerCommand | SketchChamferCornerCommand;
            interface SketchSegment {
                id: string;
                command: number;
                edges: number[];
            }
            interface SketchWithSegments<T> {
                shape: T;
                segments: SketchSegment[];
            }
            declare class TextWiresCharShapePart<T> {
                id?: string | undefined;
                shapes?: {
                    compound?: T;
                };
            }
            declare class TextWiresDataDto<T> {
                type: string;
                name: string;
                compound?: T | undefined;
                characters?: TextWiresCharShapePart<T>[] | undefined;
                width: number;
                height: number;
                center: Base.Point3;
            }
            interface VoronoiFramePiece extends VoronoiPiece {
                scale?: number;
                inset?: number;
                window?: boolean;
                hollow?: boolean;
                windows?: number;
                closedWindows?: number;
            }
            interface VoronoiFramesReport extends VoronoiReport<VoronoiCell3d> {
                pieces: VoronoiFramePiece[];
            }
            interface VoronoiBeamPiece extends VoronoiPiece {
                strut?: number;
                node?: number;
                radius: number;
            }
            interface VoronoiBeamGraph {
                nodes: Base.Point3[];
                struts: [
                    number,
                    number
                ][];
                radii: number[];
                nodeRadii: number[];
            }
            interface VoronoiBeamsReport<C extends VoronoiCellBase> extends VoronoiReport<C>, VoronoiBeamGraph {
                pieces: VoronoiBeamPiece[];
                skippedCurves: number;
            }
            type VoronoiBeamsReport2d = VoronoiBeamsReport<VoronoiCell2d>;
            type VoronoiBeamsReport3d = VoronoiBeamsReport<VoronoiCell3d>;
            type VoronoiVoidFate = "made" | "closed" | "notInside" | "tooClose" | "noCell";
            interface VoronoiFoamCell extends VoronoiCell3d {
                void: number | null;
                voidFate: VoronoiVoidFate;
                scale?: number;
                inset?: number;
                windows: number;
            }
            interface VoronoiFoamReport extends VoronoiReport<VoronoiFoamCell> {
                skin: number;
                windows: number;
                wallWindows: number;
            }
            interface ShapeWithVoronoiFramesReport<T> {
                shape: T;
                report: VoronoiFramesReport;
            }
            interface ShapeWithVoronoiBeamsReport2d<T> {
                shape: T;
                report: VoronoiBeamsReport2d;
            }
            interface ShapeWithVoronoiBeamsReport3d<T> {
                shape: T;
                report: VoronoiBeamsReport3d;
            }
            interface ShapeWithVoronoiFoamReport<T> {
                shape: T;
                report: VoronoiFoamReport;
            }
            interface VoronoiAffector<T> {
                shape: T;
                radius: number;
                strength: number;
                falloff: OCCT.voronoiFalloffEnum;
                mode: OCCT.voronoiAffectorModeEnum;
            }
            type VoronoiCellState = "built" | "empty" | "merged" | "dropped";
            type VoronoiCellPlacement = "inside" | "outside" | "crossing";
            type VoronoiHoleFate = "made" | "consumed" | "tooClose" | "noCell";
            interface VoronoiPiece {
                seeds: number[];
                walls: number[];
            }
            interface VoronoiCellBase {
                seed: number;
                state: VoronoiCellState;
                mergedInto?: number;
                placement?: VoronoiCellPlacement;
                centroid?: Base.Point3;
                pieces: number[];
            }
            interface VoronoiCell2d extends VoronoiCellBase {
                area: number;
            }
            interface VoronoiCell3d extends VoronoiCellBase {
                volume: number;
            }
            interface VoronoiHole {
                fate: VoronoiHoleFate;
                scale?: number;
                inset?: number;
                area?: number;
                reducedCorners?: number;
                smallestRadius?: number;
            }
            interface VoronoiPerforatedCell extends VoronoiCell2d {
                hole: VoronoiHole;
            }
            interface VoronoiReport<C extends VoronoiCellBase> {
                cells: C[];
                pieces: VoronoiPiece[];
                booleans: number;
            }
            type VoronoiReport2d = VoronoiReport<VoronoiCell2d>;
            type VoronoiReport3d = VoronoiReport<VoronoiCell3d>;
            type VoronoiPerforationReport = VoronoiReport<VoronoiPerforatedCell>;
            interface ShapeWithVoronoiReport2d<T> {
                shape: T;
                report: VoronoiReport2d;
            }
            interface ShapeWithVoronoiReport3d<T> {
                shape: T;
                report: VoronoiReport3d;
            }
            interface ShapeWithPerforationReport<T> {
                shape: T;
                report: VoronoiPerforationReport;
            }
        }
    }
    declare namespace Things {
        declare namespace Enums {
            declare class LodDto {
                lod: lodEnum;
            }
            declare enum lodEnum {
                low = "low",
                middle = "middle",
                high = "high"
            }
        }
        declare namespace Architecture {
            declare namespace Houses {
                declare namespace ZenHideout {
                    declare class ZenHideoutData<T> {
                        type: string;
                        name: string;
                        originalInputs?: ZenHideoutDto;
                        compound?: T;
                        shapes?: Models.OCCT.ShapeWithId<Inputs.OCCT.TopoDSShapePointer>[];
                        drawingPart?: ZenHideoutDrawingPart<T>;
                        sandwitchPartsBetweenColumns?: Things.Architecture.SandwitchPart<T>[];
                        cornerParts?: Things.Architecture.CornerPart<T>[];
                        columnParts?: Things.Architecture.ColumnPart<T>[];
                        roofParts?: Things.Architecture.RoofPart<T>[];
                        entranceCorner?: Things.Architecture.CornerEntrancePart<T>;
                        entranceTerrace?: Things.Architecture.CornerEntrancePart<T>;
                        floors?: Things.Architecture.FloorPart<T>[];
                        ceilings?: Things.Architecture.CeilingPart<T>[];
                    }
                    declare class ZenHideoutDrawingPartShapes<T> {
                        windowGlassCompound?: T;
                        glassFramesCompound?: T;
                        windowFrameCompound?: T;
                        beamsCompound?: T;
                        columnsCompound?: T;
                        firstFloorExteriorPanelsCompound?: T;
                        firstFloorInteriorPanelsCompound?: T;
                        roofExteriorPanelsCompound?: T;
                        roofInteriorPanelsCompound?: T;
                        roofCoverFirstCompound?: T;
                        roofCoverSecondCompound?: T;
                        floorCompound?: T;
                        ceilingCompound?: T;
                        stairsCompound?: T;
                    }
                    declare class ZenHideoutDrawingPart<T> {
                        shapes?: ZenHideoutDrawingPartShapes<T>;
                    }
                    declare class ZenHideoutDtoBase<T, U, V> {
                        widthFirstWing: T;
                        lengthFirstWing: T;
                        terraceWidth: T;
                        widthSecondWing: T;
                        lengthSecondWing: T;
                        heightWalls: T;
                        roofAngleFirstWing: T;
                        roofAngleSecondWing: T;
                        roofOffset: T;
                        roofInsideOverhang: T;
                        roofMaxDistAttachmentBeams: T;
                        roofAttachmentBeamWidth: T;
                        roofAttachmentBeamHeight: T;
                        roofOutsideOverhang: T;
                        columnSize: T;
                        ceilingBeamHeight: T;
                        ceilingBeamWidth: T;
                        nrCeilingBeamsBetweenColumns: T;
                        distBetweenColumns: T;
                        floorHeight: T;
                        groundLevel: T;
                        facadePanelThickness: T;
                        windowWidthOffset: T;
                        windowHeightOffset: T;
                        windowFrameThickness: T;
                        windowGlassFrameThickness: T;
                        lod: U;
                        rotation?: T;
                        origin?: V;
                    }
                    declare class ZenHideoutDto implements ZenHideoutDtoBase<number, Things.Enums.lodEnum, Inputs.Base.Point3> {
                        constructor(widthFirstWing?: number, lengthFirstWing?: number, terraceWidth?: number, widthSecondWing?: number, lengthSecondWing?: number, heightWalls?: number, roofAngleFirstWing?: number, roofAngleSecondWing?: number, roofOffset?: number, roofInsideOverhang?: number, roofMaxDistAttachmentBeams?: number, roofAttachmentBeamWidth?: number, roofAttachmentBeamHeight?: number, roofOutsideOverhang?: number, columnSize?: number, ceilingBeamHeight?: number, ceilingBeamWidth?: number, nrCeilingBeamsBetweenColumns?: number, distBetweenColumns?: number, floorHeight?: number, groundLevel?: number, facadePanelThickness?: number, windowWidthOffset?: number, windowHeightOffset?: number, windowFrameThickness?: number, windowGlassFrameThickness?: number, lod?: Things.Enums.lodEnum, skinOpacity?: number, rotation?: number, origin?: Inputs.Base.Point3);
                        widthFirstWing: number;
                        lengthFirstWing: number;
                        terraceWidth: number;
                        widthSecondWing: number;
                        lengthSecondWing: number;
                        heightWalls: number;
                        roofAngleFirstWing: number;
                        roofAngleSecondWing: number;
                        roofOffset: number;
                        roofInsideOverhang: number;
                        roofMaxDistAttachmentBeams: number;
                        roofAttachmentBeamWidth: number;
                        roofAttachmentBeamHeight: number;
                        roofOutsideOverhang: number;
                        columnSize: number;
                        ceilingBeamHeight: number;
                        ceilingBeamWidth: number;
                        nrCeilingBeamsBetweenColumns: number;
                        distBetweenColumns: number;
                        floorHeight: number;
                        groundLevel: number;
                        facadePanelThickness: number;
                        windowWidthOffset: number;
                        windowHeightOffset: number;
                        windowFrameThickness: number;
                        windowGlassFrameThickness: number;
                        lod: Things.Enums.lodEnum;
                        skinOpacity: number;
                        rotation: number;
                        origin: Inputs.Base.Point3;
                    }
                }
            }
            declare class BeamPart<T> {
                id?: string;
                name?: string;
                width?: number;
                length?: number;
                height?: number;
                shapes?: {
                    beam?: T;
                };
            }
            declare class CeilingPart<T> {
                id?: string;
                name?: string;
                area?: number;
                thickness?: number;
                polygonPoints?: Inputs.Base.Point3[];
                shapes?: {
                    compound?: T;
                };
            }
            declare class ColumnPart<T> {
                id?: string;
                name?: string;
                width?: number;
                length?: number;
                height?: number;
                shapes?: {
                    column?: T;
                };
            }
            declare class CornerEntranceDto {
                widthFirstWing: number;
                widthSecondWing: number;
                lengthStairFirstWing: number;
                lengthStairSecondWing: number;
                lengthWallFirstWing: number;
                lengthWallSecondWing: number;
                facadePanelThickness: number;
                wallThickness: number;
                wallHeightExterior: number;
                wallHeightInterior: number;
                windowFrameOffsetTop: number;
                windowFrameThickness: number;
                glassFrameThickness: number;
                doorWidth: number;
                windowWidthOffset: number;
                stairTotalHeight: number;
                createStair: boolean;
                flipDirection: boolean;
                rotation: number;
                origin: Inputs.Base.Point3;
            }
            declare class CornerEntrancePart<T> {
                id?: string;
                name?: string;
                panelThickness?: number;
                widthPanelExteriorOne?: number;
                heightPanelsExterior?: number;
                stair?: CornerStairPart<T>;
                window?: WindowCornerPart<T>;
                shapes?: {
                    compound?: T;
                    panelExterior?: T;
                    panelInterior?: T;
                };
            }
            declare class CornerPart<T> {
                id?: string;
                name?: string;
                widthPanel?: number;
                heightPanel?: number;
                thicknessPanel?: number;
                shapes?: {
                    corner?: T;
                };
            }
            declare class CornerStairDto {
                invert: boolean;
                widthFirstLanding: number;
                widthSecondLanding: number;
                lengthFirstWing: number;
                lengthSecondWing: number;
                maxWishedStepHeight: number;
                stepHeightWidthProportion: number;
                totalHeight: number;
                rotation: number;
                origin: Inputs.Base.Point3;
            }
            declare class CornerStairPart<T> extends CornerStairDto {
                id?: string;
                name?: string;
                steps?: number;
                stepWidth?: number;
                stepHeight?: number;
                shapes?: {
                    stair?: T;
                };
            }
            declare class FloorPart<T> {
                id?: string;
                name?: string;
                area?: number;
                thickness?: number;
                polygonPoints?: Inputs.Base.Point3[];
                shapes?: {
                    compound?: T;
                };
            }
            declare class ZenHideoutData<T> {
                type: string;
                name: string;
                originalInputs?: ZenHideoutDto;
                compound?: T;
                shapes?: Models.OCCT.ShapeWithId<Inputs.OCCT.TopoDSShapePointer>[];
                drawingPart?: ZenHideoutDrawingPart<T>;
                sandwitchPartsBetweenColumns?: Things.Architecture.SandwitchPart<T>[];
                cornerParts?: Things.Architecture.CornerPart<T>[];
                columnParts?: Things.Architecture.ColumnPart<T>[];
                roofParts?: Things.Architecture.RoofPart<T>[];
                entranceCorner?: Things.Architecture.CornerEntrancePart<T>;
                entranceTerrace?: Things.Architecture.CornerEntrancePart<T>;
                floors?: Things.Architecture.FloorPart<T>[];
                ceilings?: Things.Architecture.CeilingPart<T>[];
            }
            declare class ZenHideoutDrawingPartShapes<T> {
                windowGlassCompound?: T;
                glassFramesCompound?: T;
                windowFrameCompound?: T;
                beamsCompound?: T;
                columnsCompound?: T;
                firstFloorExteriorPanelsCompound?: T;
                firstFloorInteriorPanelsCompound?: T;
                roofExteriorPanelsCompound?: T;
                roofInteriorPanelsCompound?: T;
                roofCoverFirstCompound?: T;
                roofCoverSecondCompound?: T;
                floorCompound?: T;
                ceilingCompound?: T;
                stairsCompound?: T;
            }
            declare class ZenHideoutDrawingPart<T> {
                shapes?: ZenHideoutDrawingPartShapes<T>;
            }
            declare class ZenHideoutDtoBase<T, U, V> {
                widthFirstWing: T;
                lengthFirstWing: T;
                terraceWidth: T;
                widthSecondWing: T;
                lengthSecondWing: T;
                heightWalls: T;
                roofAngleFirstWing: T;
                roofAngleSecondWing: T;
                roofOffset: T;
                roofInsideOverhang: T;
                roofMaxDistAttachmentBeams: T;
                roofAttachmentBeamWidth: T;
                roofAttachmentBeamHeight: T;
                roofOutsideOverhang: T;
                columnSize: T;
                ceilingBeamHeight: T;
                ceilingBeamWidth: T;
                nrCeilingBeamsBetweenColumns: T;
                distBetweenColumns: T;
                floorHeight: T;
                groundLevel: T;
                facadePanelThickness: T;
                windowWidthOffset: T;
                windowHeightOffset: T;
                windowFrameThickness: T;
                windowGlassFrameThickness: T;
                lod: U;
                rotation?: T;
                origin?: V;
            }
            declare class ZenHideoutDto implements ZenHideoutDtoBase<number, Things.Enums.lodEnum, Inputs.Base.Point3> {
                constructor(widthFirstWing?: number, lengthFirstWing?: number, terraceWidth?: number, widthSecondWing?: number, lengthSecondWing?: number, heightWalls?: number, roofAngleFirstWing?: number, roofAngleSecondWing?: number, roofOffset?: number, roofInsideOverhang?: number, roofMaxDistAttachmentBeams?: number, roofAttachmentBeamWidth?: number, roofAttachmentBeamHeight?: number, roofOutsideOverhang?: number, columnSize?: number, ceilingBeamHeight?: number, ceilingBeamWidth?: number, nrCeilingBeamsBetweenColumns?: number, distBetweenColumns?: number, floorHeight?: number, groundLevel?: number, facadePanelThickness?: number, windowWidthOffset?: number, windowHeightOffset?: number, windowFrameThickness?: number, windowGlassFrameThickness?: number, lod?: Things.Enums.lodEnum, skinOpacity?: number, rotation?: number, origin?: Inputs.Base.Point3);
                widthFirstWing: number;
                lengthFirstWing: number;
                terraceWidth: number;
                widthSecondWing: number;
                lengthSecondWing: number;
                heightWalls: number;
                roofAngleFirstWing: number;
                roofAngleSecondWing: number;
                roofOffset: number;
                roofInsideOverhang: number;
                roofMaxDistAttachmentBeams: number;
                roofAttachmentBeamWidth: number;
                roofAttachmentBeamHeight: number;
                roofOutsideOverhang: number;
                columnSize: number;
                ceilingBeamHeight: number;
                ceilingBeamWidth: number;
                nrCeilingBeamsBetweenColumns: number;
                distBetweenColumns: number;
                floorHeight: number;
                groundLevel: number;
                facadePanelThickness: number;
                windowWidthOffset: number;
                windowHeightOffset: number;
                windowFrameThickness: number;
                windowGlassFrameThickness: number;
                lod: Things.Enums.lodEnum;
                skinOpacity: number;
                rotation: number;
                origin: Inputs.Base.Point3;
            }
            declare class RoofBeamsPart<T> {
                beamsCeiling?: BeamPart<T>[];
                beamsVerticalHigh?: BeamPart<T>[];
                beamsVerticalLow?: BeamPart<T>[];
                beamsTop?: BeamPart<T>[];
                beamsAttachment: BeamPart<T>[];
                shapes?: {
                    compound?: T;
                };
            }
            declare class RoofCoverOneSidedDto {
                name: string;
                roofAngle: number;
                roofLength: number;
                roofWidth: number;
                roofOutsideOverhang: number;
                roofInsideOverhang: number;
                roofOverhangFacade: number;
                roofThickness: number;
                roofCoverHeight: number;
                rotation: number;
                lod: Things.Enums.lodEnum;
                center: Inputs.Base.Point3;
                direction: Inputs.Base.Vector3;
            }
            declare class RoofCoverPart<T> extends RoofCoverOneSidedDto {
                id?: string;
                shapes?: {
                    compound?: T;
                };
            }
            declare class RoofPanelPart<T> {
                id?: string;
                name?: string;
                innerPanels?: SandwitchPart<T>[];
                innerFillPanels?: SandwitchPart<T>[];
                outerPanels?: SandwitchPart<T>[];
                outerFillPanels?: SandwitchPart<T>[];
                ends?: SandwitchPartFlex<T>[];
                shapes?: {
                    compoundInnerExteriorPanels?: T;
                    compoundInnerInteriorPanels?: T;
                    compoundInnerFillExteriorPanels?: T;
                    compoundInnerFillInteriorPanels?: T;
                    compoundOuterExteriorPanels?: T;
                    compoundOuterInteriorPanels?: T;
                    compoundOuterFillExteriorPanels?: T;
                    compoundOuterFillInteriorPanels?: T;
                    compoundEndsInteriorPanels?: T;
                    compoundEndsExteriorPanels?: T;
                    compound?: T;
                };
            }
            declare class RoofPart<T> {
                id?: string;
                name?: string;
                beams: RoofBeamsPart<T>;
                panels?: RoofPanelPart<T>;
                covers?: RoofCoverPart<T>[];
                shapes?: {
                    compound?: T;
                };
            }
            declare class SandwitchPanelDto {
                name: string;
                createWindow: boolean;
                createInnerPanel: boolean;
                createExteriorPanel: boolean;
                wallWidth: number;
                exteriorPanelWidth: number;
                exteriorPanelHeight: number;
                exteriorPanelThickness: number;
                exteriorPanelBottomOffset: number;
                interiorPanelWidth: number;
                interiorPanelHeight: number;
                interiorPanelThickness: number;
                interiorPanelBottomOffset: number;
                windowWidthOffset: number;
                windowHeightOffset: number;
                windowFrameThickness: number;
                windowGlassFrameThickness: number;
            }
            declare class SandwitchPanelFlexDto {
                name: string;
                createInteriorPanel: boolean;
                createExteriorPanel: boolean;
                wallWidth: number;
                exteriorPanelThickness: number;
                interiorPanelThickness: number;
                interiorPanelPolygonPoints: Inputs.Base.Point2[];
                exteriorPanelPolygonPoints: Inputs.Base.Point2[];
            }
            declare class SandwitchPart<T> extends SandwitchPanelDto {
                id?: string;
                rotation?: number;
                center?: Inputs.Base.Point3;
                direction?: Inputs.Base.Vector3;
                windows?: WindowRectangularPart<T>[];
                shapes?: {
                    panelExterior?: T;
                    panelInterior?: T;
                    compound?: T;
                };
            }
            declare class SandwitchPartFlex<T> extends SandwitchPanelFlexDto {
                id?: string;
                rotation?: number;
                center?: Inputs.Base.Point3;
                direction?: Inputs.Base.Vector3;
                windows?: WindowRectangularPart<T>[];
                shapes?: {
                    panelExterior?: T;
                    panelInterior?: T;
                    compound?: T;
                };
            }
            declare class WindowCornerDto {
                wallThickness: number;
                facadePanelThickness: number;
                glassFrameThickness: number;
                glassThickness: number;
                frameThckness: number;
                height: number;
                lengthFirst: number;
                lengthSecond: number;
                rotation: number;
                origin: Inputs.Base.Point3;
            }
            declare class WindowPartShapes<T> {
                cutout?: T;
                glass?: T;
                glassFrame?: T;
                frame?: T;
                compound?: T;
            }
            declare class WindowRectangularPart<T> extends WindowRectangularDto {
                name: string;
                id?: string;
                shapes?: WindowPartShapes<T>;
            }
            declare class WindowCornerPart<T> extends WindowCornerDto {
                name: string;
                id?: string;
                shapes?: WindowPartShapes<T>;
            }
            declare class WindowRectangularDto {
                thickness: number;
                glassFrameThickness: number;
                glassThickness: number;
                frameThickness: number;
                height: number;
                width: number;
                rotation: number;
                center: Inputs.Base.Point3;
                direction: Inputs.Base.Vector3;
            }
        }
        declare namespace KidsCorner {
            declare namespace BirdHouses {
                declare namespace WingtipVilla {
                    declare class WingtipVillaData<T> {
                        type: string;
                        name: string;
                        compound?: T;
                        roof: {
                            compound: T;
                            shapes: T[];
                        };
                        walls: {
                            compound: T;
                            shapes: T[];
                        };
                        stick: {
                            shape: T;
                        };
                        floor: {
                            shape: T;
                        };
                        chimney: {
                            shape: T;
                        };
                        basicPoints: {
                            kind: string;
                            point: Inputs.Base.Point3;
                        }[];
                    }
                    declare class WingtipVillaDto {
                        constructor(interiorWidth?: number, interiorLength?: number, interiorHeight?: number, thickness?: number, holeDiameter?: number, holeDistToBottom?: number, stickLength?: number, stickDiameter?: number, baseAttachmentHeight?: number, roofOverhang?: number, rotation?: number, chimneyHeight?: number, origin?: Inputs.Base.Point3);
                        interiorWidth: number;
                        interiorLength: number;
                        interiorHeight: number;
                        thickness: number;
                        holeDiameter: number;
                        holeDistToBottom: number;
                        stickLength: number;
                        stickDiameter: number;
                        baseAttachmentHeight: number;
                        roofOverhang: number;
                        rotation: number;
                        chimneyHeight: number;
                        origin: Inputs.Base.Point3;
                    }
                }
                declare namespace ChirpyChalet {
                    declare class ChirpyChaletData<T> {
                        type: string;
                        name: string;
                        compound?: T;
                        roof: {
                            compound: T;
                            shapes: T[];
                        };
                        walls: {
                            compound: T;
                            shapes: T[];
                        };
                        stick: {
                            shape: T;
                        };
                        floor: {
                            shape: T;
                        };
                        basicPoints: {
                            kind: string;
                            point: Inputs.Base.Point3;
                        }[];
                    }
                    declare class ChirpyChaletDto {
                        constructor(interiorWidth?: number, interiorLength?: number, interiorHeight?: number, thickness?: number, holeDiameter?: number, holeDistToBottom?: number, stickLength?: number, stickDiameter?: number, baseAttachmentHeight?: number, roofOverhang?: number, roofAngle?: number, rotation?: number, origin?: Inputs.Base.Point3);
                        interiorWidth: number;
                        interiorLength: number;
                        interiorHeight: number;
                        thickness: number;
                        holeDiameter: number;
                        holeDistToBottom: number;
                        stickLength: number;
                        stickDiameter: number;
                        baseAttachmentHeight: number;
                        roofOverhang: number;
                        roofAngle: number;
                        rotation: number;
                        origin: Inputs.Base.Point3;
                    }
                }
            }
        }
        declare namespace ThreeDPrinting {
            declare namespace Vases {
                declare namespace SerenitySwirl {
                    declare class SerenitySwirlData<T> {
                        type: string;
                        name: string;
                        compound?: T;
                    }
                    declare class SerenitySwirlDto {
                        constructor(swirl?: number, nrOfDivisions?: number, addRadiusNarrow?: number, addRadiusWide?: number, addMiddleHeight?: number, addTopHeight?: number, thickness?: number, rotation?: number, origin?: Inputs.Base.Point3);
                        swirl: number;
                        nrOfDivisions: number;
                        addRadiusNarrow: number;
                        addRadiusWide: number;
                        addMiddleHeight: number;
                        addTopHeight: number;
                        thickness: number;
                        rotation: number;
                        origin: Inputs.Base.Point3;
                    }
                }
                declare namespace ArabicArchway {
                    declare class ArabicArchwayData<T> {
                        type: string;
                        name: string;
                        compound?: T;
                        originalInputs: ArabicArchwayDto;
                        shapes?: Models.OCCT.ShapeWithId<Inputs.OCCT.TopoDSShapePointer>[];
                        drawingPart?: ArabicArchwayDrawingPart<T>;
                    }
                    declare class ArabicArchwayDrawingPartShapes<T> {
                        compound?: T;
                        vasePartsCompound?: T;
                        glassPartsCompound?: T;
                        vaseBaseCompound?: T;
                    }
                    declare class ArabicArchwayDrawingPart<T> {
                        shapes?: ArabicArchwayDrawingPartShapes<T> | {
                            [x: string]: T;
                        };
                    }
                    declare class ArabicArchwayDtoBase<T, V, P, U, B> {
                        profilePoints?: P;
                        nrOfSides: T;
                        nrOfVerticalArches: T;
                        thickness: T;
                        edgesThickness: T;
                        archCenterThickness: T;
                        baseHeight: T;
                        patchHoles: B;
                        lod?: U;
                        rotation?: T;
                        direction?: V;
                        scale?: V;
                        origin?: V;
                    }
                    declare class ArabicArchwayDto implements ArabicArchwayDtoBase<number, Inputs.Base.Point3, Inputs.Base.Point3[], Things.Enums.lodEnum, boolean> {
                        constructor(nrOfSides?: number, nrOfVerticalArches?: number, archCenterThickness?: number, edgesThickness?: number, thickness?: number, baseHeight?: number, patchHoles?: boolean, lod?: Things.Enums.lodEnum, rotation?: number, origin?: Inputs.Base.Point3, direction?: Inputs.Base.Point3, scale?: Inputs.Base.Vector3);
                        profilePoints: Inputs.Base.Point3[];
                        nrOfSides: number;
                        nrOfVerticalArches: number;
                        archCenterThickness: number;
                        edgesThickness: number;
                        thickness: number;
                        baseHeight: number;
                        patchHoles: boolean;
                        lod: Things.Enums.lodEnum;
                        rotation: number;
                        origin: Inputs.Base.Point3;
                        direction: Inputs.Base.Point3;
                        scale: Inputs.Base.Vector3;
                    }
                }
            }
            declare namespace Cups {
                declare namespace CalmCup {
                    declare class CalmCupData<T> {
                        type: string;
                        name: string;
                        originalInputs: CalmCupDto;
                        compound?: T;
                    }
                    declare class CalmCupDtoBase<T, U> {
                        height: T;
                        radiusBottom: T;
                        radiusTopOffset: T;
                        thickness: T;
                        fillet: T;
                        nrOfHandles: T;
                        handleDist: T;
                        precision: T;
                        rotation?: T;
                        scale?: T;
                        origin?: U;
                        direction?: U;
                    }
                    declare class CalmCupDto implements CalmCupDtoBase<number, Inputs.Base.Point3> {
                        constructor(height?: number, radiusBottom?: number, radiusTopOffset?: number, thickness?: number, fillet?: number, nrOfHandles?: number, handleDist?: number, precision?: number, rotation?: number, scale?: number, origin?: Inputs.Base.Point3, direction?: Inputs.Base.Vector3);
                        height: number;
                        radiusBottom: number;
                        radiusTopOffset: number;
                        thickness: number;
                        fillet: number;
                        nrOfHandles: number;
                        handleDist: number;
                        precision: number;
                        rotation: number;
                        scale: number;
                        origin: Inputs.Base.Point3;
                        direction: Inputs.Base.Vector3;
                    }
                }
                declare namespace DragonCup {
                    declare class DragonCupData<T> {
                        type: string;
                        name: string;
                        originalInputs: DragonCupDto;
                        compound?: T;
                    }
                    declare class DragonCupDtoBase<T, U> {
                        height: T;
                        radiusBottom: T;
                        radiusTopOffset: T;
                        radiusMidOffset: T;
                        rotationMidAngle: T;
                        rotationTopAngle: T;
                        thickness: T;
                        bottomThickness: T;
                        nrSkinCellsHorizontal: T;
                        nrSkinCellsVertical: T;
                        nrSkinCellDivisionsTop: T;
                        nrSkinCellDivisionsBottom: T;
                        skinCellOuterHeight: T;
                        skinCellInnerHeight: T;
                        skinCellBottomHeight: T;
                        skinCellTopHeight: T;
                        precision: T;
                        rotation?: T;
                        scale?: T;
                        origin?: U;
                        direction?: U;
                    }
                    declare class DragonCupDto implements DragonCupDtoBase<number, Inputs.Base.Point3> {
                        constructor(height?: number, radiusBottom?: number, radiusTopOffset?: number, radiusMidOffset?: number, rotationTopAngle?: number, rotationMidAngle?: number, nrSkinCellsVertical?: number, nrSkinCellsHorizontal?: number, nrSkinCellDivisionsTop?: number, nrSkinCellDivisionsBottom?: number, skinCellOuterHeight?: number, skinCellInnerHeight?: number, skinCellBottomHeight?: number, skinCellTopHeight?: number, thickness?: number, bottomThickness?: number, precision?: number, rotation?: number, scale?: number, origin?: Inputs.Base.Point3, direction?: Inputs.Base.Vector3);
                        height: number;
                        radiusBottom: number;
                        radiusTopOffset: number;
                        radiusMidOffset: number;
                        rotationTopAngle: number;
                        rotationMidAngle: number;
                        nrSkinCellsVertical: number;
                        nrSkinCellsHorizontal: number;
                        nrSkinCellDivisionsTop: number;
                        nrSkinCellDivisionsBottom: number;
                        skinCellOuterHeight: number;
                        skinCellInnerHeight: number;
                        skinCellBottomHeight: number;
                        skinCellTopHeight: number;
                        thickness: number;
                        bottomThickness: number;
                        precision: number;
                        rotation: number;
                        scale: number;
                        origin: Inputs.Base.Point3;
                        direction: Inputs.Base.Vector3;
                    }
                    declare class DragonCupModelDto<T> {
                        model: DragonCupData<T>;
                    }
                }
            }
            declare namespace Boxes {
                declare namespace SpicyBox {
                    declare class SpicyBoxData<T> {
                        type: string;
                        name: string;
                        originalInputs: SpicyBoxDto;
                        compound?: T;
                    }
                    declare class SpicyBoxDtoBase<T, U, V, Z> {
                        textTop: V;
                        textFront: V;
                        height: T;
                        coverHeight: T;
                        baseHeight: T;
                        radiusBase: T;
                        radiusOffset: T;
                        thickness: T;
                        ornamentalThickness: T;
                        nrOrnamnetsPerSide: T;
                        invertOrnaments: Z;
                        fillet: T;
                        nrSides: T;
                        nrOffsets: T;
                        precision: T;
                        rotation?: T;
                        scale?: T;
                        origin?: U;
                        direction?: U;
                    }
                    declare class SpicyBoxDto implements SpicyBoxDtoBase<number, Inputs.Base.Point3, string, boolean> {
                        constructor(textTop?: string, textFront?: string, nrSides?: number, nrOffsets?: number, height?: number, coverHeight?: number, baseHeight?: number, radiusBottom?: number, radiusTopOffset?: number, thickness?: number, ornamentalThickness?: number, nrOrnamnetsPerSide?: number, invertOrnaments?: boolean, fillet?: number, precision?: number, rotation?: number, scale?: number, origin?: Inputs.Base.Point3, direction?: Inputs.Base.Vector3);
                        textTop: string;
                        textFront: string;
                        nrSides: number;
                        nrOffsets: number;
                        height: number;
                        radiusBase: number;
                        radiusOffset: number;
                        coverHeight: number;
                        baseHeight: number;
                        thickness: number;
                        ornamentalThickness: number;
                        nrOrnamnetsPerSide: number;
                        invertOrnaments: boolean;
                        fillet: number;
                        precision: number;
                        rotation: number;
                        scale: number;
                        origin: Inputs.Base.Point3;
                        direction: Inputs.Base.Vector3;
                    }
                    declare class SpicyBoxModelDto<T> {
                        model: SpicyBoxData<T>;
                    }
                }
            }
            declare namespace Medals {
                declare namespace EternalLove {
                    declare class EternalLoveData<T> {
                        type: string;
                        name: string;
                        originalInputs: EternalLoveDto;
                        compound?: T;
                    }
                    declare class EternalLoveDtoBase<T, U, B, V> {
                        textHeading: T;
                        textName: T;
                        fullModel: B;
                        thickness: U;
                        decorationThickness: U;
                        rotation?: U;
                        origin?: V;
                        direction?: V;
                    }
                    declare class EternalLoveDto implements EternalLoveDtoBase<string, number, boolean, Inputs.Base.Point3> {
                        constructor(textHeading?: string, textName?: string, fullModel?: boolean, thickness?: number, decorationThickness?: number, rotation?: number, origin?: Inputs.Base.Point3, direction?: Inputs.Base.Vector3);
                        textHeading: string;
                        textName: string;
                        fullModel: boolean;
                        thickness: number;
                        decorationThickness: number;
                        rotation: number;
                        origin: Inputs.Base.Point3;
                        direction: Inputs.Base.Vector3;
                    }
                }
            }
            declare namespace Desktop {
                declare namespace PhoneNest {
                    declare class PhoneNestData<T> {
                        type: string;
                        name: string;
                        originalInputs: PhoneNestDto;
                        compound?: T;
                        drawingPart?: PhoneNestDrawingPart<T>;
                        mainPart?: PhoneNestMainPart<T>;
                        shapes?: Models.OCCT.ShapeWithId<Inputs.OCCT.TopoDSShapePointer>[];
                    }
                    declare class PhoneNestDrawDto<T> {
                        mainMaterial?: T;
                        phoneMaterial?: T;
                        drawFaces: boolean;
                        precision: number;
                        drawEdges: boolean;
                        edgeColour: Inputs.Base.Color;
                        edgeWidth: number;
                    }
                    declare class PhoneNestDrawingPartShapes<T> {
                        main?: T;
                        phone?: T;
                    }
                    declare class PhoneNestDrawingPart<T> extends Part {
                        shapes?: PhoneNestDrawingPartShapes<T>;
                    }
                    declare class PhoneNestDtoBase<T, U, B> {
                        heightBottom: T;
                        heightTop: T;
                        widthBack: T;
                        widthFront: T;
                        length: T;
                        backOffset: T;
                        thickness: T;
                        filletRadius: T;
                        applyOrnaments: B;
                        phoneHeight: T;
                        phoneWidth: T;
                        phoneThickness: T;
                        precision: T;
                        rotation?: T;
                        scale?: T;
                        origin?: U;
                        direction?: U;
                    }
                    declare class PhoneNestDto implements PhoneNestDtoBase<number, Inputs.Base.Point3, boolean> {
                        constructor(heightBottom?: number, heightTop?: number, widthBack?: number, widthFront?: number, length?: number, backOffset?: number, thickness?: number, applyOrnaments?: boolean, filletRadius?: number, phoneHeight?: number, phoneWidth?: number, phoneThickness?: number, precision?: number, drawEdges?: boolean, rotation?: number, scale?: number, origin?: Inputs.Base.Point3, direction?: Inputs.Base.Vector3);
                        heightBottom: number;
                        heightTop: number;
                        widthBack: number;
                        widthFront: number;
                        length: number;
                        backOffset: number;
                        thickness: number;
                        applyOrnaments: boolean;
                        filletRadius: number;
                        phoneHeight: number;
                        phoneWidth: number;
                        phoneThickness: number;
                        precision: number;
                        drawEdges: boolean;
                        rotation: number;
                        scale: number;
                        origin: Inputs.Base.Point3;
                        direction: Inputs.Base.Vector3;
                    }
                    declare class PhoneNestModelDto<T> {
                        model: PhoneNestData<T>;
                    }
                    declare class PhoneNestMainPart<T> extends Part {
                        shapes?: {
                            phone?: T;
                            main?: T;
                            compound?: T;
                        };
                    }
                }
            }
        }
        declare namespace LaserCutting {
            declare namespace Gadgets {
                declare namespace DropletsPhoneHolder {
                    declare class DropletsPhoneHolderData<T> {
                        type: string;
                        name: string;
                        compound?: T;
                        originalInputs: DropletsPhoneHolderDto;
                        shapes?: Models.OCCT.ShapeWithId<Inputs.OCCT.TopoDSShapePointer>[];
                        drawingPart?: DropletsPhoneHolderDrawingPart<T>;
                    }
                    declare class DropletsPhoneHolderDrawingPartShapes<T> {
                        compound?: T;
                        phoneHolderCompound?: T;
                        cutWiresCompound?: T;
                        engravingWiresCompound?: T;
                    }
                    declare class DropletsPhoneHolderDrawingPart<T> {
                        shapes?: DropletsPhoneHolderDrawingPartShapes<T> | {
                            [x: string]: T;
                        };
                    }
                    declare class DropletsPhoneHolderDtoBase<S, B, T, V> {
                        title?: S;
                        subtitle: S;
                        includeLogo: B;
                        thickness: T;
                        kerf: T;
                        phoneWidth: T;
                        phoneHeight: T;
                        phoneThickness: T;
                        backLength: T;
                        angle: T;
                        offsetAroundPhone: T;
                        penShelf: T;
                        phoneLockHeight: T;
                        filletRadius: T;
                        includePattern: B;
                        densityPattern: T;
                        holesForWire: B;
                        wireInputThickness: T;
                        includeModel: B;
                        includeDrawings: B;
                        spacingDrawings: T;
                        rotation?: T;
                        direction?: V;
                        scale?: V;
                        origin?: V;
                    }
                    declare class DropletsPhoneHolderDto implements DropletsPhoneHolderDtoBase<string, boolean, number, Inputs.Base.Vector3> {
                        constructor(title?: string, subtitle?: string, includeLogo?: boolean, thickness?: number, kerf?: number, phoneWidth?: number, phoneHeight?: number, phoneThickness?: number, backLength?: number, angle?: number, offsetAroundPhone?: number, penShelf?: number, phoneLockHeight?: number, filletRadius?: number, includePattern?: boolean, densityPattern?: number, holesForWire?: boolean, wireInputThickness?: number, includeModel?: boolean, includeDrawings?: boolean, spacingDrawings?: number, rotation?: number, origin?: Inputs.Base.Point3, direction?: Inputs.Base.Point3, scale?: Inputs.Base.Vector3);
                        title: string;
                        subtitle: string;
                        includeLogo: boolean;
                        thickness: number;
                        kerf: number;
                        phoneWidth: number;
                        phoneHeight: number;
                        phoneThickness: number;
                        backLength: number;
                        angle: number;
                        offsetAroundPhone: number;
                        penShelf: number;
                        phoneLockHeight: number;
                        filletRadius: number;
                        includePattern: boolean;
                        densityPattern: number;
                        holesForWire: boolean;
                        wireInputThickness: number;
                        includeModel: boolean;
                        includeDrawings: boolean;
                        spacingDrawings: number;
                        rotation: number;
                        origin: Inputs.Base.Point3;
                        direction: Inputs.Base.Point3;
                        scale: Inputs.Base.Vector3;
                    }
                    declare class DropletsPhoneHolderModelDto<T> {
                        model: DropletsPhoneHolderData<T>;
                    }
                    declare class DropletsPhoneHolderModelDxfDto<T> {
                        model: DropletsPhoneHolderData<T>;
                        cutWiresColor: Inputs.Base.Color;
                        engravingWiresColor: Inputs.Base.Color;
                        fileName: string;
                        angularDeflection: number;
                        curvatureDeflection: number;
                        minimumOfPoints: number;
                        uTolerance: number;
                        minimumLength: number;
                    }
                    declare class DropletsPhoneHolderModelStepDto<T> {
                        model: DropletsPhoneHolderData<T>;
                        fileName: string;
                        adjustYZ: boolean;
                    }
                }
            }
        }
        declare namespace Furniture {
            declare namespace Chairs {
                declare namespace SnakeChair {
                    declare class SnakeChairData<T> {
                        type: string;
                        name: string;
                        originalInputs: SnakeChairDto;
                        compound?: T;
                        drawingPart?: SnakeChairDrawingPart<T>;
                        mainPart?: SnakeChairMainPart<T>;
                        shapes?: Models.OCCT.ShapeWithId<Inputs.OCCT.TopoDSShapePointer>[];
                    }
                    declare class SnakeChairDrawDto<T> {
                        mainMaterial?: T;
                        drawFaces: boolean;
                        precision: number;
                        drawEdges: boolean;
                        edgeColour: Inputs.Base.Color;
                        edgeWidth: number;
                    }
                    declare class SnakeChairDrawingPartShapes<T> {
                        main?: T;
                    }
                    declare class SnakeChairDrawingPart<T> extends Part {
                        shapes?: SnakeChairDrawingPartShapes<T>;
                    }
                    declare class SnakeChairDtoBase<T, U> {
                        sittingHeight: T;
                        backRestOffset: T;
                        backRestHeight: T;
                        width: T;
                        length: T;
                        thickness: T;
                        ornamentDepth: T;
                        nrOrnamentPlanks: T;
                        filletRadius: T;
                        precision: T;
                        rotation?: T;
                        scale?: T;
                        origin?: U;
                        direction?: U;
                    }
                    declare class SnakeChairDto implements SnakeChairDtoBase<number, Inputs.Base.Point3> {
                        constructor(sittingHeight?: number, backRestOffset?: number, backRestHeight?: number, width?: number, length?: number, thickness?: number, nrOrnamentPlanks?: number, ornamentDepth?: number, filletRadius?: number, precision?: number, drawEdges?: boolean, rotation?: number, scale?: number, origin?: Inputs.Base.Point3, direction?: Inputs.Base.Vector3);
                        sittingHeight: number;
                        backRestOffset: number;
                        backRestHeight: number;
                        width: number;
                        length: number;
                        thickness: number;
                        nrOrnamentPlanks: number;
                        ornamentDepth: number;
                        filletRadius: number;
                        precision: number;
                        drawEdges: boolean;
                        rotation: number;
                        scale: number;
                        origin: Inputs.Base.Point3;
                        direction: Inputs.Base.Vector3;
                    }
                    declare class SnakeChairModelDto<T> {
                        model: SnakeChairData<T>;
                    }
                    declare class SnakeChairMainPart<T> extends Part {
                        sittingCenter?: Inputs.Base.Point3;
                        shapes?: {
                            sittingWire?: T;
                            compound?: T;
                        };
                    }
                }
            }
            declare namespace Tables {
                declare namespace ElegantTable {
                    declare class ElegantTableData<T> {
                        type: string;
                        name: string;
                        originalInputs: ElegantTableDto;
                        compound?: T;
                        drawingPart?: ElegantTableDrawingPart<T>;
                        topPart?: ElegantTableTopPart<T>;
                        legParts?: ElegantTableLegPart<T>[];
                        shapes?: Models.OCCT.ShapeWithId<Inputs.OCCT.TopoDSShapePointer>[];
                    }
                    declare class ElegantTableDrawDto<T> {
                        topMaterial?: T;
                        topBaseMaterial?: T;
                        legsMaterial?: T;
                        drawFaces: boolean;
                        precision: number;
                        drawEdges: boolean;
                        edgeColour: Inputs.Base.Color;
                        edgeWidth: number;
                    }
                    declare class ElegantTableDrawingPartShapes<T> {
                        top?: T;
                        topBase?: T;
                        legs?: T;
                    }
                    declare class ElegantTableDrawingPart<T> extends Part {
                        shapes?: ElegantTableDrawingPartShapes<T>;
                    }
                    declare class ElegantTableDtoBase<T, U> {
                        height: T;
                        width: T;
                        length: T;
                        topThickness: T;
                        topOffset: T;
                        bottomThickness: T;
                        minFillet: T;
                        radiusLegTop: T;
                        radiusLegBottom: T;
                        nrLegPairs: T;
                        precision: T;
                        rotation?: T;
                        scale?: T;
                        origin?: U;
                        direction?: U;
                    }
                    declare class ElegantTableDto implements ElegantTableDtoBase<number, Inputs.Base.Point3> {
                        constructor(height?: number, width?: number, length?: number, topThickness?: number, topOffset?: number, bottomThickness?: number, minFillet?: number, radiusLegTop?: number, radiusLegBottom?: number, nrLegPairs?: number, precision?: number, drawEdges?: boolean, rotation?: number, scale?: number, origin?: Inputs.Base.Point3, direction?: Inputs.Base.Vector3);
                        height: number;
                        width: number;
                        length: number;
                        topThickness: number;
                        topOffset: number;
                        bottomThickness: number;
                        minFillet: number;
                        radiusLegTop: number;
                        radiusLegBottom: number;
                        nrLegPairs: number;
                        precision: number;
                        drawEdges: boolean;
                        rotation: number;
                        scale: number;
                        origin: Inputs.Base.Point3;
                        direction: Inputs.Base.Vector3;
                    }
                    declare class ElegantTableLegByIndexDto<T> {
                        model: ElegantTableData<T>;
                        index: number;
                    }
                    declare class ElegantTableLegPart<T> extends Part {
                        topCenter?: Inputs.Base.Point3;
                        bottomCenter?: Inputs.Base.Point3;
                        topRadius?: number;
                        bottomRadius?: number;
                        shapes?: {
                            topCircleWire?: T;
                            bottomCircleWire?: T;
                            leg?: T;
                        };
                    }
                    declare class ElegantTableModelDto<T> {
                        model: ElegantTableData<T>;
                    }
                    declare class ElegantTableTopPart<T> extends Part {
                        topCenter?: Inputs.Base.Point3;
                        bottomCenter?: Inputs.Base.Point3;
                        shapes?: {
                            topPanel?: T;
                            topWire?: T;
                            bottomWire?: T;
                            bottomPanel?: T;
                            compound?: T;
                        };
                    }
                }
                declare namespace GoodCoffeeTable {
                    declare class GoodCoffeeTableData<T> {
                        type: string;
                        name: string;
                        originalInputs: GoodCoffeeTableDto;
                        compound?: T;
                        drawingPart?: GoodCoffeeTableDrawingPart<T>;
                        topPart?: GoodCoffeeTableTopPart<T>;
                        shelfPart?: GoodCoffeeTableShelfPart<T>;
                        legParts?: GoodCoffeeTableLegPart<T>[];
                        shapes?: Models.OCCT.ShapeWithId<Inputs.OCCT.TopoDSShapePointer>[];
                    }
                    declare class GoodCoffeeTableDrawDto<T> {
                        topGlassMaterial?: T;
                        topMaterial?: T;
                        shelfMaterial?: T;
                        legsMaterial?: T;
                        drawFaces: boolean;
                        precision: number;
                        drawEdges: boolean;
                        edgeColour: Inputs.Base.Color;
                        edgeWidth: number;
                    }
                    declare class GoodCoffeeTableDrawingPartShapes<T> {
                        top?: T;
                        topGlass?: T;
                        shelf?: T;
                        legs?: T;
                    }
                    declare class GoodCoffeeTableDrawingPart<T> extends Part {
                        shapes?: GoodCoffeeTableDrawingPartShapes<T>;
                    }
                    declare class GoodCoffeeTableDtoBase<T, U> {
                        height: T;
                        width: T;
                        length: T;
                        topThickness: T;
                        topGlassOffset: T;
                        glassThickness: T;
                        glassHolderLength: T;
                        chamfer: T;
                        shelfTopOffset: T;
                        shelfThickness: T;
                        legWidth: T;
                        legDepth: T;
                        precision: T;
                        rotation?: T;
                        scale?: T;
                        origin?: U;
                        direction?: U;
                    }
                    declare class GoodCoffeeTableDto implements GoodCoffeeTableDtoBase<number, Inputs.Base.Point3> {
                        constructor(height?: number, width?: number, length?: number, chamfer?: number, topThickness?: number, topGlassOffset?: number, glassThickness?: number, glassHolderLength?: number, shelfTopOffset?: number, shelfThickness?: number, legWidth?: number, legDepth?: number, precision?: number, drawEdges?: boolean, rotation?: number, scale?: number, origin?: Inputs.Base.Point3, direction?: Inputs.Base.Vector3);
                        height: number;
                        width: number;
                        length: number;
                        chamfer: number;
                        topThickness: number;
                        topGlassOffset: number;
                        glassThickness: number;
                        glassHolderLength: number;
                        shelfTopOffset: number;
                        shelfThickness: number;
                        legWidth: number;
                        legDepth: number;
                        precision: number;
                        drawEdges: boolean;
                        rotation: number;
                        scale: number;
                        origin: Inputs.Base.Point3;
                        direction: Inputs.Base.Vector3;
                    }
                    declare class GoodCoffeeTableLegByIndexDto<T> {
                        model: GoodCoffeeTableData<T>;
                        index: number;
                    }
                    declare class GoodCoffeeTableLegPart<T> extends Part {
                        topCenter?: Inputs.Base.Point3;
                        bottomCenter?: Inputs.Base.Point3;
                        width: number;
                        depth: number;
                        height: number;
                        shapes?: {
                            topWire?: T;
                            bottomWire?: T;
                            leg?: T;
                        };
                    }
                    declare class GoodCoffeeTableModelDto<T> {
                        model: GoodCoffeeTableData<T>;
                    }
                    declare class GoodCoffeeTableShelfPart<T> extends Part {
                        topCenter?: Inputs.Base.Point3;
                        bottomCenter?: Inputs.Base.Point3;
                        shapes?: {
                            topWire?: T;
                            bottomWire?: T;
                            compound?: T;
                        };
                    }
                    declare class GoodCoffeeTableTopPart<T> extends Part {
                        topCenter?: Inputs.Base.Point3;
                        shapes?: {
                            topFrame?: T;
                            topWire?: T;
                            glassWire?: T;
                            glassPanel?: T;
                            compound?: T;
                        };
                    }
                }
                declare namespace SnakeTable {
                    declare class SnakeTableData<T> {
                        type: string;
                        name: string;
                        originalInputs: SnakeTableDto;
                        compound?: T;
                        drawingPart?: SnakeTableDrawingPart<T>;
                        mainPart?: SnakeTableMainPart<T>;
                        shapes?: Models.OCCT.ShapeWithId<Inputs.OCCT.TopoDSShapePointer>[];
                    }
                    declare class SnakeTableDrawDto<T> {
                        mainMaterial?: T;
                        glassMaterial?: T;
                        drawFaces: boolean;
                        precision: number;
                        drawEdges: boolean;
                        edgeColour: Inputs.Base.Color;
                        edgeWidth: number;
                    }
                    declare class SnakeTableDrawingPartShapes<T> {
                        main?: T;
                        glass?: T;
                    }
                    declare class SnakeTableDrawingPart<T> extends Part {
                        shapes?: SnakeTableDrawingPartShapes<T>;
                    }
                    declare class SnakeTableDtoBase<T, U> {
                        height: T;
                        width: T;
                        length: T;
                        supportLength: T;
                        shelfHeight: T;
                        glassThickness: T;
                        glassOffset: T;
                        thickness: T;
                        ornamentDepth: T;
                        nrOrnamentPlanks: T;
                        filletRadius: T;
                        precision: T;
                        rotation?: T;
                        scale?: T;
                        origin?: U;
                        direction?: U;
                    }
                    declare class SnakeTableDto implements SnakeTableDtoBase<number, Inputs.Base.Point3> {
                        constructor(height?: number, width?: number, length?: number, supportLength?: number, shelfHeight?: number, thickness?: number, glassThickness?: number, glassOffset?: number, nrOrnamentPlanks?: number, ornamentDepth?: number, filletRadius?: number, precision?: number, drawEdges?: boolean, rotation?: number, scale?: number, origin?: Inputs.Base.Point3, direction?: Inputs.Base.Vector3);
                        height: number;
                        width: number;
                        length: number;
                        supportLength: number;
                        shelfHeight: number;
                        thickness: number;
                        glassThickness: number;
                        glassOffset: number;
                        nrOrnamentPlanks: number;
                        ornamentDepth: number;
                        filletRadius: number;
                        precision: number;
                        drawEdges: boolean;
                        rotation: number;
                        scale: number;
                        origin: Inputs.Base.Point3;
                        direction: Inputs.Base.Vector3;
                    }
                    declare class SnakeTableModelDto<T> {
                        model: SnakeTableData<T>;
                    }
                    declare class SnakeTableMainPart<T> extends Part {
                        topCenter?: Inputs.Base.Point3;
                        shapes?: {
                            topWire?: T;
                            glass?: T;
                            main?: T;
                            compound?: T;
                        };
                    }
                }
            }
        }
        declare namespace Shared {
            declare class Part {
                id?: string;
                rotation?: number;
                center?: Inputs.Base.Point3;
                scale?: Inputs.Base.Vector3;
                direction?: Inputs.Base.Vector3;
            }
        }
    }
    declare namespace Advanced {
        declare namespace Enums {
            declare enum outputShapeEnum {
                wire = "wire",
                face = "face",
                solid = "solid"
            }
        }
        declare namespace Text3D {
            declare class CharacterPart<T> {
                id: string;
                shapes?: {
                    compound?: T;
                };
            }
            declare class FacePart<T> {
                id: string;
                type: faceTypeEnum;
                shapes?: {
                    face?: T;
                };
            }
            declare enum faceTextVarEnum {
                separatedExtrusion = "separatedExtrusion",
                integratedExtrusion = "integratedExtrusion",
                cutout = "cutout"
            }
            declare enum faceTypeEnum {
                compound = "compound",
                cutout = "originalCutout",
                cutoutInsideCharacter = "cutoutInsideCharacter"
            }
            declare class FontDefinition {
                name: string;
                type?: fontsEnum;
                variant?: fontVariantsEnum;
                font: Font;
            }
            declare const fontsModel: {
                key: string;
                variants: string[];
            }[];
            declare enum fontVariantsEnum {
                Regular = "Regular",
                Black = "Black",
                Bold = "Bold",
                ExtraBold = "ExtraBold",
                Medium = "Medium",
                SemiBold = "SemiBold",
                BlackItalic = "BlackItalic",
                BoldItalic = "BoldItalic",
                Italic = "Italic",
                Light = "Light",
                LightItalic = "LightItalic",
                MediumItalic = "MediumItalic",
                Thin = "Thin",
                ThinItalic = "ThinItalic",
                ExtraLight = "ExtraLight"
            }
            declare enum fontsEnum {
                Aboreto = "Aboreto",
                Bungee = "Bungee",
                IndieFlower = "IndieFlower",
                Lugrasimo = "Lugrasimo",
                Orbitron = "Orbitron",
                Roboto = "Roboto",
                RobotoSlab = "RobotoSlab",
                Silkscreen = "Silkscreen",
                Tektur = "Tektur",
                Workbench = "Workbench"
            }
            declare enum recAlignmentEnum {
                leftTop = "leftTop",
                leftMiddle = "leftMiddle",
                leftBottom = "leftBottom",
                centerTop = "centerTop",
                centerMiddle = "centerMiddle",
                centerBottom = "centerBottom",
                rightTop = "rightTop",
                rightMiddle = "rightMiddle",
                rightBottom = "rightBottom"
            }
            declare class Text3DData<T> {
                type: string;
                name: string;
                advanceWidth: number;
                boundingBox: {
                    x1: number;
                    y1: number;
                    x2: number;
                    y2: number;
                };
                originalInputs?: Text3DDto | Texts3DFaceDto<T>;
                compound?: T;
                characterParts?: CharacterPart<T>[];
                faceParts?: FacePart<T>[];
                shapes?: Models.OCCT.ShapeWithId<Inputs.OCCT.TopoDSShapePointer>[];
                characterCenterCoordinates: Inputs.Base.Point3[];
            }
            declare class Text3DDto {
                constructor(text?: string, fontType?: fontsEnum, fontVariant?: fontVariantsEnum, fontSize?: number, height?: number, rotation?: number, origin?: Inputs.Base.Vector3, direction?: Inputs.Base.Vector3, originAlignment?: recAlignmentEnum);
                text: string;
                fontType: fontsEnum;
                fontVariant: fontVariantsEnum;
                fontSize: number;
                height: number;
                rotation: number;
                origin: Inputs.Base.Vector3;
                direction: Inputs.Base.Vector3;
                originAlignment: recAlignmentEnum;
            }
            declare class Text3DFaceDefinitionDto {
                constructor(faceTextVar?: faceTextVarEnum, text?: string, fontType?: fontsEnum, fontVariant?: fontVariantsEnum, fontSize?: number, height?: number, rotation?: number, originParamU?: number, originParamV?: number, originAlignment?: recAlignmentEnum);
                faceTextVar: faceTextVarEnum;
                text: string;
                fontType: fontsEnum;
                fontVariant: fontVariantsEnum;
                fontSize: number;
                height: number;
                rotation: number;
                originParamU: number;
                originParamV: number;
                originAlignment: recAlignmentEnum;
            }
            declare class Text3DFaceDefinitionUrlDto {
                constructor(faceTextVar?: faceTextVarEnum, text?: string, fontUrl?: string, fontSize?: number, height?: number, rotation?: number, originParamU?: number, originParamV?: number, originAlignment?: recAlignmentEnum);
                faceTextVar: faceTextVarEnum;
                text: string;
                fontUrl: string;
                fontSize: number;
                height: number;
                rotation: number;
                originParamU: number;
                originParamV: number;
                originAlignment: recAlignmentEnum;
            }
            declare class Text3DFaceDefinitionUrlParsedDto {
                constructor(faceTextVar?: faceTextVarEnum, text?: string, letterPaths?: any, fontSize?: number, height?: number, rotation?: number, originParamU?: number, originParamV?: number, originAlignment?: recAlignmentEnum);
                faceTextVar: faceTextVarEnum;
                text: string;
                letterPaths: any;
                fontSize: number;
                height: number;
                rotation: number;
                originParamU: number;
                originParamV: number;
                originAlignment: recAlignmentEnum;
            }
            declare class Text3DFaceDto<T> {
                constructor(face?: T, facePlanar?: boolean, faceTextVar?: faceTextVarEnum, text?: string, fontType?: fontsEnum, fontVariant?: fontVariantsEnum, fontSize?: number, height?: number, rotation?: number, originParamU?: number, originParamV?: number, originAlignment?: recAlignmentEnum);
                face: T;
                facePlanar: boolean;
                faceTextVar: faceTextVarEnum;
                text: string;
                fontType: fontsEnum;
                fontVariant: fontVariantsEnum;
                fontSize: number;
                height: number;
                rotation: number;
                originParamU: number;
                originParamV: number;
                originAlignment: recAlignmentEnum;
            }
            declare class Text3DFaceUrlDto<T> {
                constructor(face?: T, facePlanar?: boolean, faceTextVar?: faceTextVarEnum, text?: string, fontUrl?: string, fontSize?: number, height?: number, rotation?: number, originParamU?: number, originParamV?: number, originAlignment?: recAlignmentEnum);
                face: T;
                facePlanar: boolean;
                faceTextVar: faceTextVarEnum;
                text: string;
                fontUrl: string;
                fontSize: number;
                height: number;
                rotation: number;
                originParamU: number;
                originParamV: number;
                originAlignment: recAlignmentEnum;
            }
            declare class Text3DFaceUrlParsedDto<T> {
                constructor(face?: T, facePlanar?: boolean, faceTextVar?: faceTextVarEnum, text?: string, letterPaths?: any, fontSize?: number, height?: number, rotation?: number, originParamU?: number, originParamV?: number, originAlignment?: recAlignmentEnum);
                face: T;
                facePlanar: boolean;
                faceTextVar: faceTextVarEnum;
                text: string;
                letterPaths: any;
                fontSize: number;
                height: number;
                rotation: number;
                originParamU: number;
                originParamV: number;
                originAlignment: recAlignmentEnum;
            }
            declare class Text3DLetterByIndexDto<T> {
                model: Text3DData<T>;
                index: number;
            }
            declare class Text3DModelDto<T> {
                model: Text3DData<T>;
            }
            declare class Text3DUrlDto {
                constructor(text?: string, fontUrl?: string, fontSize?: number, height?: number, rotation?: number, origin?: Inputs.Base.Vector3, direction?: Inputs.Base.Vector3, originAlignment?: recAlignmentEnum);
                text: string;
                fontUrl: string;
                fontSize: number;
                height: number;
                rotation: number;
                origin: Inputs.Base.Vector3;
                direction: Inputs.Base.Vector3;
                originAlignment: recAlignmentEnum;
            }
            declare class Text3DUrlParsedDto {
                constructor(text?: string, letterPaths?: any, fontSize?: number, height?: number, rotation?: number, origin?: Inputs.Base.Vector3, direction?: Inputs.Base.Vector3, originAlignment?: recAlignmentEnum);
                text: string;
                letterPaths: any;
                fontSize: number;
                height: number;
                rotation: number;
                origin: Inputs.Base.Vector3;
                direction: Inputs.Base.Vector3;
                originAlignment: recAlignmentEnum;
            }
            declare class Texts3DFaceDto<T> {
                constructor(face: T, facePlanar?: boolean, definitions?: Text3DFaceDefinitionDto[]);
                face: T;
                facePlanar: boolean;
                definitions: Text3DFaceDefinitionDto[];
            }
            declare class Texts3DFaceUrlDto<T> {
                constructor(face: T, facePlanar?: boolean, definitions?: Text3DFaceDefinitionUrlDto[]);
                face: T;
                facePlanar: boolean;
                definitions: Text3DFaceDefinitionUrlDto[];
            }
            declare class Texts3DFaceUrlParsedDto<T> {
                constructor(face: T, facePlanar?: boolean, definitions?: Text3DFaceDefinitionUrlParsedDto[]);
                face: T;
                facePlanar: boolean;
                definitions: Text3DFaceDefinitionUrlParsedDto[];
            }
        }
        declare namespace Patterns {
            declare namespace FacePatterns {
                declare namespace PyramidSimple {
                    declare class PyramidSimpleAffectorsDto<T> {
                        constructor(faces?: T[], affectorPoints?: Inputs.Base.Point3[], uNumber?: number, vNumber?: number, minHeight?: number, maxHeight?: number, precision?: number);
                        faces: T[];
                        affectorPoints: Inputs.Base.Point3[];
                        affectorRadiusList?: number[];
                        affectorFactors?: number[];
                        uNumber: number;
                        vNumber: number;
                        defaultHeight: number;
                        affectMinHeight: number;
                        affectMaxHeight: number;
                        precision: number;
                    }
                    declare class PyramidSimpeByIndexDto<T> {
                        model: PyramidSimpleData<T>;
                        index: number;
                    }
                    declare class PyramidSimpleCellPart<T> {
                        id: string;
                        uIndex: number;
                        vIndex: number;
                        cornerPoint1: Inputs.Base.Point3;
                        cornerPoint2: Inputs.Base.Point3;
                        cornerPoint3: Inputs.Base.Point3;
                        cornerPoint4: Inputs.Base.Point3;
                        cornerNormal1?: Inputs.Base.Vector3;
                        cornerNormal2?: Inputs.Base.Vector3;
                        cornerNormal3?: Inputs.Base.Vector3;
                        cornerNormal4?: Inputs.Base.Vector3;
                        centerPoint?: Inputs.Base.Point3;
                        centerNormal?: Inputs.Base.Point3;
                        topPoint?: Inputs.Base.Point3;
                        shapes?: {
                            wire1?: T;
                            wire2?: T;
                            wire3?: T;
                            wire4?: T;
                            face1?: T;
                            face2?: T;
                            face3?: T;
                            face4?: T;
                            compound?: T;
                        };
                    }
                    declare class PyramidSimpleData<T> {
                        type: string;
                        name: string;
                        originalInputs?: PyramidSimpleDto<T> | PyramidSimpleAffectorsDto<T>;
                        compound?: T;
                        shapes?: Models.OCCT.ShapeWithId<Inputs.OCCT.TopoDSShapePointer>[];
                        faceParts?: PyramidSimpleFacePart<T>[];
                        topCoordinates: Inputs.Base.Point3[];
                    }
                    declare class PyramidSimpleDto<T> {
                        constructor(faces?: T[], uNumber?: number, vNumber?: number, height?: number);
                        faces: T[];
                        uNumber: number;
                        vNumber: number;
                        height: number;
                        precision: number;
                    }
                    declare class PyramidSimpleFacePart<T> {
                        id: string;
                        cells?: PyramidSimpleCellPart<T>[];
                        shapes?: {
                            compound?: T;
                            startPolylineWireU?: T;
                            startPolylineWireV?: T;
                            endPolylineWireU?: T;
                            endPolylineWireV?: T;
                            compoundPolylineWiresU?: T;
                            compoundPolylineWiresV?: T;
                            compoundPolylineWiresUV?: T;
                        };
                    }
                    declare class PyramidSimpleModelCellDto<T> {
                        cells: PyramidSimpleCellPart<T>;
                    }
                    declare class PyramidSimpleModelCellsDto<T> {
                        cells: PyramidSimpleCellPart<T>[];
                    }
                    declare class PyramidSimpleModelCellsIndexDto<T> {
                        cells: PyramidSimpleCellPart<T>[];
                        index: number;
                    }
                    declare class PyramidSimpleModelDto<T> {
                        model: PyramidSimpleData<T>;
                    }
                    declare class PyramidSimpleModelFaceCellIndexDto<T> {
                        model: PyramidSimpleData<T>;
                        faceIndex: number;
                        uIndex: number;
                        vIndex: number;
                    }
                    declare class PyramidSimpleModelFaceCellsUIndexDto<T> {
                        model: PyramidSimpleData<T>;
                        faceIndex: number;
                        uIndex: number;
                    }
                    declare class PyramidSimpleModelFaceCellsVIndexDto<T> {
                        model: PyramidSimpleData<T>;
                        faceIndex: number;
                        vIndex: number;
                    }
                    declare class PyramidSimpleModelFaceIndexDto<T> {
                        model: PyramidSimpleData<T>;
                        faceIndex: number;
                    }
                }
            }
        }
        declare namespace Navigation {
            declare class FlyToDto {
                constructor(cameraPosition?: Inputs.Base.Point3, cameraTarget?: Inputs.Base.Point3, animationSpeed?: number, ease?: Inputs.Math.easeEnum);
                cameraPosition: Inputs.Base.Point3;
                cameraTarget: Inputs.Base.Point3;
                animationSpeed: number;
                ease: Inputs.Math.easeEnum;
            }
            declare class FocusFromAngleDto {
                constructor(meshes?: BABYLON.Mesh[], includeChildren?: boolean, orientation?: number[], distance?: number, padding?: number, animationSpeed?: number, ease?: Inputs.Math.easeEnum);
                meshes: BABYLON.Mesh[];
                includeChildren: boolean;
                orientation: number[];
                distance?: number;
                padding: number;
                animationSpeed: number;
                ease: Inputs.Math.easeEnum;
            }
            declare class PointOfInterestDto {
                constructor(name?: string, position?: Inputs.Base.Point3, cameraTarget?: Inputs.Base.Point3, cameraPosition?: Inputs.Base.Point3, style?: PointOfInterestStyleDto, animationSpeed?: number, ease?: Inputs.Math.easeEnum);
                name: string;
                position: Inputs.Base.Point3;
                cameraTarget: Inputs.Base.Point3;
                cameraPosition: Inputs.Base.Point3;
                style?: PointOfInterestStyleDto;
                animationSpeed: number;
                ease: Inputs.Math.easeEnum;
            }
            declare class PointOfInterestEntity extends PointOfInterestDto {
                type: string;
                entityName: string;
            }
            declare class PointOfInterestStyleDto {
                constructor(pointSize?: number, pointColor?: string, hoverPointColor?: string, pulseColor?: string, pulseMinSize?: number, pulseMaxSize?: number, pulseThickness?: number, pulseSpeed?: number, textColor?: string, hoverTextColor?: string, textSize?: number, textFontWeight?: number, textBackgroundColor?: string, textBackgroundOpacity?: number, textBackgroundStroke?: boolean, textBackgroundStrokeThickness?: number, textBackgroundRadius?: number, textPosition?: Inputs.Base.topBottomEnum, stableSize?: boolean, alwaysOnTop?: boolean);
                pointSize?: number | undefined;
                pointColor?: Inputs.Base.Color;
                hoverPointColor?: Inputs.Base.Color;
                pulseColor?: Inputs.Base.Color;
                hoverPulseColor?: Inputs.Base.Color;
                pulseMinSize?: number | undefined;
                pulseMaxSize?: number | undefined;
                pulseThickness?: number | undefined;
                pulseSpeed?: number | undefined;
                textColor?: Inputs.Base.Color;
                hoverTextColor?: Inputs.Base.Color;
                textSize?: number | undefined;
                textFontWeight?: number | undefined;
                textBackgroundColor?: Inputs.Base.Color;
                textBackgroundOpacity: number;
                textBackgroundStroke: boolean;
                textBackgroundStrokeThickness: number;
                textBackgroundRadius: number;
                textPosition: Inputs.Base.topBottomEnum;
                stableSize: boolean;
                alwaysOnTop: boolean;
            }
            declare class ZoomOnDto {
                constructor(meshes?: BABYLON.Mesh[], includeChildren?: boolean, animationSpeed?: number, offset?: number, doNotUpdateMaxZ?: boolean, ease?: Inputs.Math.easeEnum);
                meshes: BABYLON.Mesh[];
                includeChildren: boolean;
                animationSpeed: number;
                offset: number;
                doNotUpdateMaxZ: boolean;
                ease: Inputs.Math.easeEnum;
            }
        }
        declare namespace Dimensions {
            declare class AngularDimensionDto {
                constructor(centerPoint?: Inputs.Base.Point3, direction1?: Inputs.Base.Vector3, direction2?: Inputs.Base.Vector3, radius?: number, labelOffset?: number, decimalPlaces?: number, labelSuffix?: string, labelOverwrite?: string, radians?: boolean, removeTrailingZeros?: boolean, style?: DimensionStyleDto);
                centerPoint: Inputs.Base.Point3;
                direction1: Inputs.Base.Vector3;
                direction2: Inputs.Base.Vector3;
                radius: number;
                labelOffset: number;
                decimalPlaces: number;
                labelSuffix: string;
                labelOverwrite: string;
                radians: boolean;
                removeTrailingZeros: boolean;
                style?: DimensionStyleDto;
            }
            declare class AngularDimensionEntity extends AngularDimensionDto {
                type: string;
                entityName: string;
                id?: string;
            }
            declare class DiametralDimensionDto {
                constructor(centerPoint?: Inputs.Base.Point3, direction?: Inputs.Base.Vector3, diameter?: number, labelOffset?: number, decimalPlaces?: number, labelSuffix?: string, labelOverwrite?: string, showCenterMark?: boolean, removeTrailingZeros?: boolean, style?: DimensionStyleDto);
                centerPoint: Inputs.Base.Point3;
                direction: Inputs.Base.Vector3;
                diameter: number;
                labelOffset: number;
                decimalPlaces: number;
                labelSuffix: string;
                labelOverwrite: string;
                showCenterMark: boolean;
                removeTrailingZeros: boolean;
                style?: DimensionStyleDto;
            }
            declare class DiametralDimensionEntity extends DiametralDimensionDto {
                type: string;
                entityName: string;
                id?: string;
            }
            declare class DimensionStyleDto {
                constructor(lineColor?: string, lineThickness?: number, extensionLineLength?: number, arrowTailLength?: number, textColor?: string, textSize?: number, textFontWeight?: number, textBackgroundColor?: string, textBackgroundOpacity?: number, textBackgroundStroke?: boolean, textBackgroundStrokeThickness?: number, textBackgroundRadius?: number, textStableSize?: boolean, arrowSize?: number, arrowColor?: string, showArrows?: boolean, textBillboard?: boolean, occlusionCheckInterval?: number, alwaysOnTop?: boolean);
                lineColor: Inputs.Base.Color;
                lineThickness: number;
                extensionLineLength: number;
                arrowTailLength: number;
                textColor: Inputs.Base.Color;
                textSize: number;
                textFontWeight: number;
                textBackgroundColor: Inputs.Base.Color;
                textBackgroundOpacity: number;
                textBackgroundStroke: boolean;
                textBackgroundStrokeThickness: number;
                textBackgroundRadius: number;
                textStableSize: boolean;
                arrowSize: number;
                arrowColor: Inputs.Base.Color;
                showArrows: boolean;
                textBillboard: boolean;
                occlusionCheckInterval: number;
                alwaysOnTop: boolean;
            }
            declare class LinearDimensionDto {
                constructor(startPoint?: Inputs.Base.Point3, endPoint?: Inputs.Base.Point3, direction?: Inputs.Base.Vector3, labelOffset?: number, decimalPlaces?: number, labelSuffix?: string, labelOverwrite?: string, removeTrailingZeros?: boolean, style?: DimensionStyleDto);
                startPoint: Inputs.Base.Point3;
                endPoint: Inputs.Base.Point3;
                direction: Inputs.Base.Vector3;
                labelOffset: number;
                decimalPlaces: number;
                labelSuffix: string;
                labelOverwrite: string;
                removeTrailingZeros: boolean;
                style?: DimensionStyleDto;
            }
            declare class LinearDimensionEntity extends LinearDimensionDto {
                type: string;
                entityName: string;
                id?: string;
            }
            declare enum ordinateAxisEnum {
                x = "x",
                y = "y",
                z = "z"
            }
            declare class OrdinateDimensionDto {
                constructor(measurementPoint?: Inputs.Base.Point3, referencePoint?: Inputs.Base.Point3, axis?: ordinateAxisEnum, labelOffset?: number, decimalPlaces?: number, labelSuffix?: string, labelOverwrite?: string, showLeaderLine?: boolean, removeTrailingZeros?: boolean, style?: DimensionStyleDto);
                measurementPoint: Inputs.Base.Point3;
                referencePoint: Inputs.Base.Point3;
                axis: ordinateAxisEnum;
                labelOffset: number;
                decimalPlaces: number;
                labelSuffix: string;
                labelOverwrite: string;
                showLeaderLine: boolean;
                removeTrailingZeros: boolean;
                style?: DimensionStyleDto;
            }
            declare class OrdinateDimensionEntity extends OrdinateDimensionDto {
                type: string;
                entityName: string;
                id?: string;
            }
            declare class RadialDimensionDto {
                constructor(centerPoint?: Inputs.Base.Point3, radiusPoint?: Inputs.Base.Point3, labelOffset?: number, decimalPlaces?: number, labelSuffix?: string, labelOverwrite?: string, showDiameter?: boolean, showCenterMark?: boolean, removeTrailingZeros?: boolean, style?: DimensionStyleDto);
                centerPoint: Inputs.Base.Point3;
                radiusPoint: Inputs.Base.Point3;
                labelOffset: number;
                decimalPlaces: number;
                labelSuffix: string;
                labelOverwrite: string;
                showDiameter: boolean;
                showCenterMark: boolean;
                removeTrailingZeros: boolean;
                style?: DimensionStyleDto;
            }
            declare class RadialDimensionEntity extends RadialDimensionDto {
                type: string;
                entityName: string;
                id?: string;
            }
        }
    }
    declare class BitByBitJSCAD {
        jscadWorkerManager: JSCADWorkerManager;
        jscad: JSCAD;
        constructor();
        init(jscad: Worker): void;
    }
    declare class JSCADBooleans {
        private readonly jscadWorkerManager;
        intersect(inputs: Inputs.JSCAD.BooleanObjectsDto): Promise<Inputs.JSCAD.JSCADEntity>;
        subtract(inputs: Inputs.JSCAD.BooleanObjectsDto): Promise<Inputs.JSCAD.JSCADEntity>;
        union(inputs: Inputs.JSCAD.BooleanObjectsDto): Promise<Inputs.JSCAD.JSCADEntity>;
        intersectTwo(inputs: Inputs.JSCAD.BooleanTwoObjectsDto): Promise<Inputs.JSCAD.JSCADEntity>;
        subtractTwo(inputs: Inputs.JSCAD.BooleanTwoObjectsDto): Promise<Inputs.JSCAD.JSCADEntity>;
        unionTwo(inputs: Inputs.JSCAD.BooleanTwoObjectsDto): Promise<Inputs.JSCAD.JSCADEntity>;
        subtractFrom(inputs: Inputs.JSCAD.BooleanObjectsFromDto): Promise<Inputs.JSCAD.JSCADEntity>;
        minkowskiSum(inputs: Inputs.JSCAD.MinkowskiSumDto): Promise<Inputs.JSCAD.JSCADEntity>;
    }
    declare class JSCADColors {
        private readonly jscadWorkerManager;
        colorize(inputs: Inputs.JSCAD.ColorizeDto): Promise<Inputs.JSCAD.JSCADEntity | Inputs.JSCAD.JSCADEntity[]>;
    }
    declare class JSCADExpansions {
        private readonly jscadWorkerManager;
        expand(inputs: Inputs.JSCAD.ExpandDto): Promise<Inputs.JSCAD.JSCADEntity>;
        offset(inputs: Inputs.JSCAD.ExpansionDto): Promise<Inputs.JSCAD.JSCADEntity>;
    }
    declare class JSCADExtrusions {
        private readonly jscadWorkerManager;
        extrudeLinear(inputs: Inputs.JSCAD.ExtrudeLinearDto): Promise<Inputs.JSCAD.JSCADEntity>;
        extrudeRectangular(inputs: Inputs.JSCAD.ExtrudeRectangularDto): Promise<Inputs.JSCAD.JSCADEntity>;
        extrudeRectangularPoints(inputs: Inputs.JSCAD.ExtrudeRectangularPointsDto): Promise<Inputs.JSCAD.JSCADEntity>;
        extrudeRotate(inputs: Inputs.JSCAD.ExtrudeRotateDto): Promise<Inputs.JSCAD.JSCADEntity>;
    }
    declare class JSCADHulls {
        private readonly jscadWorkerManager;
        hullChain(inputs: Inputs.JSCAD.HullDto): Promise<Inputs.JSCAD.JSCADEntity>;
        hull(inputs: Inputs.JSCAD.HullDto): Promise<Inputs.JSCAD.JSCADEntity>;
        isConvex(inputs: Inputs.JSCAD.SolidDto): Promise<boolean>;
    }
    declare class JSCAD {
        private readonly jscadWorkerManager;
        readonly booleans: JSCADBooleans;
        readonly expansions: JSCADExpansions;
        readonly extrusions: JSCADExtrusions;
        readonly hulls: JSCADHulls;
        readonly path: JSCADPath;
        readonly polygon: JSCADPolygon;
        readonly shapes: JSCADShapes;
        readonly text: JSCADText;
        readonly colors: JSCADColors;
        toPolygonPoints(inputs: Inputs.JSCAD.MeshDto): Promise<Inputs.Base.Mesh3>;
        transformSolids(inputs: Inputs.JSCAD.TransformSolidsDto): Promise<Inputs.JSCAD.JSCADEntity[]>;
        transformSolid(inputs: Inputs.JSCAD.TransformSolidDto): Promise<Inputs.JSCAD.JSCADEntity>;
        downloadSolidSTL(inputs: Inputs.JSCAD.DownloadSolidDto): Promise<void>;
        downloadSolidsSTL(inputs: Inputs.JSCAD.DownloadSolidsDto): Promise<void>;
        downloadGeometryDxf(inputs: Inputs.JSCAD.DownloadGeometryDto): Promise<void>;
        downloadGeometry3MF(inputs: Inputs.JSCAD.DownloadGeometryDto): Promise<void>;
        private downloadFile;
    }
    declare class JSCADPath {
        private readonly jscadWorkerManager;
        createFromPoints(inputs: Inputs.JSCAD.PathFromPointsDto): Promise<Inputs.JSCAD.JSCADEntity>;
        createPathsFromPoints(inputs: Inputs.JSCAD.PathsFromPointsDto): Promise<Inputs.JSCAD.JSCADEntity[]>;
        createFromPolyline(inputs: Inputs.JSCAD.PathFromPolylineDto): Promise<Inputs.JSCAD.JSCADEntity>;
        createEmpty(): Promise<Inputs.JSCAD.JSCADEntity>;
        close(inputs: Inputs.JSCAD.PathDto): Promise<Inputs.JSCAD.JSCADEntity>;
        appendPoints(inputs: Inputs.JSCAD.PathAppendPointsDto): Promise<Inputs.JSCAD.JSCADEntity>;
        appendPolyline(inputs: Inputs.JSCAD.PathAppendPolylineDto): Promise<Inputs.JSCAD.JSCADEntity>;
        appendArc(inputs: Inputs.JSCAD.PathAppendArcDto): Promise<Inputs.JSCAD.JSCADEntity>;
    }
    declare class JSCADPolygon {
        private readonly jscadWorkerManager;
        createFromPoints(inputs: Inputs.JSCAD.PointsDto): Promise<Inputs.JSCAD.JSCADEntity>;
        createFromPolyline(inputs: Inputs.JSCAD.PolylineDto): Promise<Inputs.JSCAD.JSCADEntity>;
        createFromCurve(inputs: Inputs.JSCAD.CurveDto): Promise<Inputs.JSCAD.JSCADEntity>;
        createFromPath(inputs: Inputs.JSCAD.PathDto): Promise<Inputs.JSCAD.JSCADEntity>;
        circle(inputs: Inputs.JSCAD.CircleDto): Promise<Inputs.JSCAD.JSCADEntity>;
        ellipse(inputs: Inputs.JSCAD.EllipseDto): Promise<Inputs.JSCAD.JSCADEntity>;
        rectangle(inputs: Inputs.JSCAD.RectangleDto): Promise<Inputs.JSCAD.JSCADEntity>;
        roundedRectangle(inputs: Inputs.JSCAD.RoundedRectangleDto): Promise<Inputs.JSCAD.JSCADEntity>;
        square(inputs: Inputs.JSCAD.SquareDto): Promise<Inputs.JSCAD.JSCADEntity>;
        star(inputs: Inputs.JSCAD.StarDto): Promise<Inputs.JSCAD.JSCADEntity>;
    }
    declare class JSCADShapes {
        private readonly jscadWorkerManager;
        cube(inputs: Inputs.JSCAD.CubeDto): Promise<Inputs.JSCAD.JSCADEntity>;
        cubesOnCenterPoints(inputs: Inputs.JSCAD.CubeCentersDto): Promise<Inputs.JSCAD.JSCADEntity[]>;
        cuboid(inputs: Inputs.JSCAD.CuboidDto): Promise<Inputs.JSCAD.JSCADEntity>;
        cuboidsOnCenterPoints(inputs: Inputs.JSCAD.CuboidCentersDto): Promise<Inputs.JSCAD.JSCADEntity[]>;
        cylinderElliptic(inputs: Inputs.JSCAD.CylidnerEllipticDto): Promise<Inputs.JSCAD.JSCADEntity>;
        cylinderEllipticOnCenterPoints(inputs: Inputs.JSCAD.CylidnerCentersEllipticDto): Promise<Inputs.JSCAD.JSCADEntity[]>;
        cylinder(inputs: Inputs.JSCAD.CylidnerDto): Promise<Inputs.JSCAD.JSCADEntity>;
        cylindersOnCenterPoints(inputs: Inputs.JSCAD.CylidnerCentersDto): Promise<Inputs.JSCAD.JSCADEntity[]>;
        ellipsoid(inputs: Inputs.JSCAD.EllipsoidDto): Promise<Inputs.JSCAD.JSCADEntity>;
        ellipsoidsOnCenterPoints(inputs: Inputs.JSCAD.EllipsoidCentersDto): Promise<Inputs.JSCAD.JSCADEntity[]>;
        geodesicSphere(inputs: Inputs.JSCAD.GeodesicSphereDto): Promise<Inputs.JSCAD.JSCADEntity>;
        geodesicSpheresOnCenterPoints(inputs: Inputs.JSCAD.GeodesicSphereCentersDto): Promise<Inputs.JSCAD.JSCADEntity[]>;
        roundedCuboid(inputs: Inputs.JSCAD.RoundedCuboidDto): Promise<Inputs.JSCAD.JSCADEntity>;
        roundedCuboidsOnCenterPoints(inputs: Inputs.JSCAD.RoundedCuboidCentersDto): Promise<Inputs.JSCAD.JSCADEntity[]>;
        roundedCylinder(inputs: Inputs.JSCAD.RoundedCylidnerDto): Promise<Inputs.JSCAD.JSCADEntity>;
        roundedCylindersOnCenterPoints(inputs: Inputs.JSCAD.RoundedCylidnerCentersDto): Promise<Inputs.JSCAD.JSCADEntity[]>;
        sphere(inputs: Inputs.JSCAD.SphereDto): Promise<Inputs.JSCAD.JSCADEntity>;
        spheresOnCenterPoints(inputs: Inputs.JSCAD.SphereCentersDto): Promise<Inputs.JSCAD.JSCADEntity[]>;
        torus(inputs: Inputs.JSCAD.TorusDto): Promise<Inputs.JSCAD.JSCADEntity>;
        fromPolygonPoints(inputs: Inputs.JSCAD.FromPolygonPoints): Promise<Inputs.JSCAD.JSCADEntity>;
    }
    declare class JSCADText {
        private readonly jscadWorkerManager;
        cylindricalText(inputs: Inputs.JSCAD.CylinderTextDto): Promise<Inputs.JSCAD.JSCADEntity[]>;
        sphericalText(inputs: Inputs.JSCAD.SphereTextDto): Promise<Inputs.JSCAD.JSCADEntity[]>;
        createVectorText(inputs: Inputs.JSCAD.TextDto): Promise<Inputs.Base.Point2[][]>;
    }
    declare class BitByBitManifold {
        manifoldWorkerManager: ManifoldWorkerManager;
        manifold: ManifoldBitByBit;
        constructor();
        init(manifold: Worker): void;
    }
    declare class CrossSectionBooleans {
        private readonly manifoldWorkerManager;
        subtract(inputs: Inputs.Manifold.TwoCrossSectionsDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        add(inputs: Inputs.Manifold.TwoCrossSectionsDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        intersect(inputs: Inputs.Manifold.TwoCrossSectionsDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        differenceTwo(inputs: Inputs.Manifold.TwoCrossSectionsDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        unionTwo(inputs: Inputs.Manifold.TwoCrossSectionsDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        intersectionTwo(inputs: Inputs.Manifold.TwoCrossSectionsDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        difference(inputs: Inputs.Manifold.CrossSectionsDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        union(inputs: Inputs.Manifold.CrossSectionsDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        intersection(inputs: Inputs.Manifold.CrossSectionsDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
    }
    declare class ManifoldCrossSection {
        private readonly manifoldWorkerManager;
        readonly shapes: CrossSectionShapes;
        readonly operations: CrossSectionOperations;
        readonly booleans: CrossSectionBooleans;
        readonly transforms: CrossSectionTransforms;
        readonly evaluate: CrossSectionEvaluate;
        crossSectionFromPoints(inputs: Inputs.Manifold.CrossSectionFromPolygonPointsDto): Promise<Inputs.Manifold.CrossSectionPointer>;
        crossSectionFromPolygons(inputs: Inputs.Manifold.CrossSectionFromPolygonsPointsDto): Promise<Inputs.Manifold.CrossSectionPointer>;
        crossSectionToPolygons(inputs: Inputs.Manifold.CrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Base.Vector2[][]>;
        crossSectionToPoints(inputs: Inputs.Manifold.CrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Base.Point3[][]>;
        crossSectionsToPolygons(inputs: Inputs.Manifold.CrossSectionsDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Base.Vector2[][][]>;
        crossSectionsToPoints(inputs: Inputs.Manifold.CrossSectionsDto<Inputs.Manifold.CrossSectionPointer>): Promise<number[][][][]>;
    }
    declare class CrossSectionEvaluate {
        private readonly manifoldWorkerManager;
        area(inputs: Inputs.Manifold.CrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<number>;
        isEmpty(inputs: Inputs.Manifold.CrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<boolean>;
        numVert(inputs: Inputs.Manifold.CrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<number>;
        numContour(inputs: Inputs.Manifold.CrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<number>;
        bounds(inputs: Inputs.Manifold.CrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Base.Vector2[]>;
    }
    declare class CrossSectionOperations {
        private readonly manifoldWorkerManager;
        hull(inputs: Inputs.Manifold.CrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        extrude(inputs: Inputs.Manifold.ExtrudeDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        revolve(inputs: Inputs.Manifold.RevolveDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        loft(inputs: Inputs.Manifold.LoftDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        sweep(inputs: Inputs.Manifold.SweepDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        offset(inputs: Inputs.Manifold.OffsetDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        simplify(inputs: Inputs.Manifold.SimplifyDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        compose(inputs: Inputs.Manifold.ComposeDto<(Inputs.Manifold.CrossSectionPointer | Inputs.Base.Vector2[])[]>): Promise<Inputs.Manifold.CrossSectionPointer>;
        decompose(inputs: Inputs.Manifold.CrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer[]>;
    }
    declare class CrossSectionShapes {
        private readonly manifoldWorkerManager;
        create(inputs: Inputs.Manifold.CreateContourSectionDto): Promise<Inputs.Manifold.CrossSectionPointer>;
        square(inputs: Inputs.Manifold.SquareDto): Promise<Inputs.Manifold.CrossSectionPointer>;
        circle(inputs: Inputs.Manifold.CircleDto): Promise<Inputs.Manifold.CrossSectionPointer>;
        rectangle(inputs: Inputs.Manifold.RectangleDto): Promise<Inputs.Manifold.CrossSectionPointer>;
    }
    declare class CrossSectionTransforms {
        private readonly manifoldWorkerManager;
        scale2D(inputs: Inputs.Manifold.Scale2DCrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        scale(inputs: Inputs.Manifold.ScaleCrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        mirror(inputs: Inputs.Manifold.MirrorCrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        translate(inputs: Inputs.Manifold.TranslateCrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        translateXY(inputs: Inputs.Manifold.TranslateXYCrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        rotate(inputs: Inputs.Manifold.RotateCrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        transform(inputs: Inputs.Manifold.TransformCrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        warp(inputs: Inputs.Manifold.CrossSectionWarpDto<Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
    }
    declare class ManifoldBooleans {
        private readonly manifoldWorkerManager;
        minkowskiSum(inputs: Inputs.Manifold.TwoManifoldsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        minkowskiDifference(inputs: Inputs.Manifold.TwoManifoldsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        subtract(inputs: Inputs.Manifold.TwoManifoldsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        add(inputs: Inputs.Manifold.TwoManifoldsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        intersect(inputs: Inputs.Manifold.TwoManifoldsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        differenceTwo(inputs: Inputs.Manifold.TwoManifoldsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        unionTwo(inputs: Inputs.Manifold.TwoManifoldsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        intersectionTwo(inputs: Inputs.Manifold.TwoManifoldsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        difference(inputs: Inputs.Manifold.ManifoldsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        union(inputs: Inputs.Manifold.ManifoldsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        intersection(inputs: Inputs.Manifold.ManifoldsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        split(inputs: Inputs.Manifold.SplitManifoldsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer[]>;
        splitByPlane(inputs: Inputs.Manifold.SplitByPlaneDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer[]>;
        splitByPlaneOnOffsets(inputs: Inputs.Manifold.SplitByPlaneOnOffsetsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer[]>;
        trimByPlane(inputs: Inputs.Manifold.TrimByPlaneDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
    }
    declare class ManifoldEvaluate {
        private readonly manifoldWorkerManager;
        surfaceArea(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<number>;
        volume(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<number>;
        isEmpty(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<boolean>;
        numVert(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<number>;
        numTri(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<number>;
        numEdge(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<number>;
        numProp(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<number>;
        numPropVert(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<number>;
        boundingBox(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Base.Vector3[]>;
        tolerance(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<number>;
        genus(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<number>;
        minGap(inputs: Inputs.Manifold.ManifoldsMinGapDto<Inputs.Manifold.ManifoldPointer>): Promise<number>;
        rayCast(inputs: Inputs.Manifold.RayCastDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.RayHit[]>;
        originalID(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<number>;
        status(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<string>;
    }
    declare class Manifold {
        private readonly manifoldWorkerManager;
        readonly shapes: ManifoldShapes;
        readonly booleans: ManifoldBooleans;
        readonly operations: ManifoldOperations;
        readonly transforms: ManifoldTransforms;
        readonly evaluate: ManifoldEvaluate;
        manifoldToMesh(inputs: Inputs.Manifold.ManifoldToMeshDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.DecomposedManifoldMeshDto>;
        manifoldsToMeshes(inputs: Inputs.Manifold.ManifoldsToMeshesDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.DecomposedManifoldMeshDto[]>;
    }
    declare class ManifoldOperations {
        private readonly manifoldWorkerManager;
        hull(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        hullPoints(inputs: Inputs.Manifold.HullPointsDto<(Inputs.Base.Point3 | Inputs.Manifold.ManifoldPointer)[]>): Promise<Inputs.Manifold.ManifoldPointer>;
        slice(inputs: Inputs.Manifold.SliceDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        project(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.CrossSectionPointer>;
        setTolerance(inputs: Inputs.Manifold.ManifoldRefineToleranceDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        reserveIds(inputs: Inputs.Manifold.CountDto): Promise<number>;
        asOriginal(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        compose(inputs: Inputs.Manifold.ManifoldsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        decompose(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer[]>;
        calculateNormals(inputs: Inputs.Manifold.CalculateNormalsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        calculateCurvature(inputs: Inputs.Manifold.CalculateCurvatureDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        refineToTolerance(inputs: Inputs.Manifold.ManifoldRefineToleranceDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        refineToLength(inputs: Inputs.Manifold.ManifoldRefineLengthDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        refine(inputs: Inputs.Manifold.ManifoldRefineDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        smoothOut(inputs: Inputs.Manifold.ManifoldSmoothOutDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        smoothByNormals(inputs: Inputs.Manifold.ManifoldSmoothByNormalsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        simplify(inputs: Inputs.Manifold.ManifoldSimplifyDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        setProperties(inputs: Inputs.Manifold.ManifoldSetPropertiesDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
    }
    declare class ManifoldShapes {
        private readonly manifoldWorkerManager;
        manifoldFromMesh(inputs: Inputs.Manifold.CreateFromMeshDto): Promise<Inputs.Manifold.ManifoldPointer>;
        fromPolygonPoints(inputs: Inputs.Manifold.FromPolygonPointsDto): Promise<Inputs.Manifold.ManifoldPointer>;
        cube(inputs: Inputs.Manifold.CubeDto): Promise<Inputs.Manifold.ManifoldPointer>;
        sphere(inputs: Inputs.Manifold.SphereDto): Promise<Inputs.Manifold.ManifoldPointer>;
        tetrahedron(): Promise<Inputs.Manifold.ManifoldPointer>;
        cylinder(inputs: Inputs.Manifold.CylinderDto): Promise<Inputs.Manifold.ManifoldPointer>;
    }
    declare class ManifoldTransforms {
        private readonly manifoldWorkerManager;
        scale3D(inputs: Inputs.Manifold.Scale3DDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        scale(inputs: Inputs.Manifold.Scale3DDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        mirror(inputs: Inputs.Manifold.MirrorDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        translate(inputs: Inputs.Manifold.TranslateDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        translateByVectors(inputs: Inputs.Manifold.TranslateByVectorsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer[]>;
        translateXYZ(inputs: Inputs.Manifold.TranslateXYZDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        rotate(inputs: Inputs.Manifold.RotateDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        rotateXYZ(inputs: Inputs.Manifold.RotateXYZDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        transform(inputs: Inputs.Manifold.TransformDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        transforms(inputs: Inputs.Manifold.TransformsDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
        warp(inputs: Inputs.Manifold.ManifoldWarpDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.ManifoldPointer>;
    }
    declare class ManifoldBitByBit {
        private readonly manifoldWorkerManager;
        readonly manifold: Manifold;
        readonly crossSection: ManifoldCrossSection;
        readonly mesh: Mesh;
        readonly recipes: ManifoldRecipes;
        manifoldToMeshPointer(inputs: Inputs.Manifold.ManifoldToMeshDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Manifold.MeshPointer>;
        decomposeManifoldOrCrossSection(inputs: Inputs.Manifold.DecomposeManifoldOrCrossSectionDto<Inputs.Manifold.ManifoldPointer | Inputs.Manifold.CrossSectionPointer>): Promise<Inputs.Manifold.DecomposedManifoldMeshDto | Inputs.Base.Vector2[][]>;
        toPolygonPoints(inputs: Inputs.Manifold.ManifoldDto<Inputs.Manifold.ManifoldPointer>): Promise<Inputs.Base.Mesh3>;
        decomposeManifoldsOrCrossSections(inputs: Inputs.Manifold.DecomposeManifoldsOrCrossSectionsDto<Inputs.Manifold.ManifoldPointer | Inputs.Manifold.CrossSectionPointer>): Promise<(Inputs.Manifold.DecomposedManifoldMeshDto | Inputs.Base.Vector2[][])[]>;
        deleteManifoldOrCrossSection(inputs: Inputs.Manifold.ManifoldOrCrossSectionDto<Inputs.Manifold.CrossSectionPointer>): Promise<void>;
        deleteManifoldsOrCrossSections(inputs: Inputs.Manifold.ManifoldsOrCrossSectionsDto<Inputs.Manifold.CrossSectionPointer>): Promise<void>;
    }
    declare class MeshEvaluate {
        private readonly manifoldWorkerManager;
        position(inputs: Inputs.Manifold.MeshVertexIndexDto<Inputs.Manifold.MeshPointer>): Promise<Inputs.Base.Point3>;
        verts(inputs: Inputs.Manifold.MeshTriangleIndexDto<Inputs.Manifold.MeshPointer>): Promise<number[]>;
        tangent(inputs: Inputs.Manifold.MeshHalfEdgeIndexDto<Inputs.Manifold.MeshPointer>): Promise<number[]>;
        extras(inputs: Inputs.Manifold.MeshVertexIndexDto<Inputs.Manifold.MeshPointer>): Promise<number[]>;
        transform(inputs: Inputs.Manifold.MeshTriangleRunIndexDto<Inputs.Manifold.MeshPointer>): Promise<number[]>;
        backside(inputs: Inputs.Manifold.MeshTriangleRunIndexDto<Inputs.Manifold.MeshPointer>): Promise<boolean>;
        hasNormals(inputs: Inputs.Manifold.MeshTriangleRunIndexDto<Inputs.Manifold.MeshPointer>): Promise<boolean>;
        numProp(inputs: Inputs.Manifold.MeshDto<Inputs.Manifold.MeshPointer>): Promise<number>;
        numVert(inputs: Inputs.Manifold.MeshDto<Inputs.Manifold.MeshPointer>): Promise<number>;
        numTri(inputs: Inputs.Manifold.MeshDto<Inputs.Manifold.MeshPointer>): Promise<number>;
        numRun(inputs: Inputs.Manifold.MeshDto<Inputs.Manifold.MeshPointer>): Promise<number>;
    }
    declare class Mesh {
        readonly operations: MeshOperations;
        readonly evaluate: MeshEvaluate;
    }
    declare class MeshOperations {
        private readonly manifoldWorkerManager;
        merge(inputs: Inputs.Manifold.MeshDto<Inputs.Manifold.MeshPointer>): Promise<boolean>;
    }
    declare class ManifoldRecipes {
        private readonly manifoldWorkerManager;
        build(inputs: Inputs.Manifold.BuildRecipeDto): Promise<Inputs.Manifold.ManifoldPointer[]>;
        meshes(inputs: Inputs.Manifold.BuildRecipeMeshesDto): Promise<Inputs.Manifold.RecipeMeshesDto>;
        surfaceMeshes(inputs: Inputs.Manifold.RecipeSurfaceMeshesDto): Promise<Inputs.Manifold.DecomposedManifoldMeshDto[]>;
    }
    interface IfcReference {
        readonly ref: number;
    }
    interface IfcEnumerationValue {
        readonly enum: string;
    }
    interface IfcTypedValue {
        readonly type: string;
        readonly value: IfcValue;
    }
    interface IfcBinaryValue {
        readonly binary: string;
    }
    interface IfcDerivedValue {
        readonly derived: true;
    }
    type IfcValue = null | boolean | number | string | IfcReference | IfcEnumerationValue | IfcTypedValue | IfcBinaryValue | IfcDerivedValue | readonly IfcValue[];
    interface IfcEntity {
        readonly id: number;
        readonly type: string;
        readonly args: readonly IfcValue[];
    }
    interface IfcFileHeader {
        readonly description: readonly string[];
        readonly implementationLevel: string;
        readonly name: string;
        readonly timeStamp: string;
        readonly author: readonly string[];
        readonly organization: readonly string[];
        readonly preprocessorVersion: string;
        readonly originatingSystem: string;
        readonly authorization: string;
        readonly schemaIdentifiers: readonly string[];
    }
    interface StepHeaderEntity {
        readonly type: string;
        readonly args: readonly IfcValue[];
        readonly text: string;
        readonly offset: number;
    }
    interface StepIndex {
        readonly bytes: Uint8Array;
        readonly count: number;
        readonly ids: Int32Array;
        readonly typeCodes: Uint16Array;
        readonly typeTable: readonly string[];
        readonly argStart: Uint32Array;
        readonly argEnd: Uint32Array;
        readonly rowStart: Uint32Array;
        readonly rowEnd: Uint32Array;
        readonly header: readonly StepHeaderEntity[];
        readonly headerEnd: number;
        readonly afterHeader: number;
        readonly sectionStarts: readonly number[];
    }
    interface StepRows {
        count: number;
        ids: Int32Array;
        typeCodes: Uint16Array;
        readonly typeTable: string[];
        readonly codesOfHash: Map<number, number[]>;
        argStart: Uint32Array;
        argEnd: Uint32Array;
        rowStart: Uint32Array;
        rowEnd: Uint32Array;
    }
    interface RowSpans {
        readonly rowStart: number;
        readonly argStart: number;
        readonly argEnd: number;
        readonly rowEnd: number;
    }
    interface ParseFrame {
        readonly items: IfcValue[];
        readonly typeName: string | undefined;
    }
    type TypeSpelling = (typeName: string) => string;
    declare class IFCAssemblies {
        private readonly ifcWorkerManager;
        add(inputs: Inputs.IFC.AddAssemblyDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class IFCBeams {
        private readonly ifcWorkerManager;
        add(inputs: Inputs.IFC.AddBeamDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class BitByBitIFC {
        ifcWorkerManager: IFCWorkerManager;
        ifc: IFCBitByBit;
        constructor();
        init(worker: Worker | IFCWorkerMock): void;
    }
    declare class IFCColumns {
        private readonly ifcWorkerManager;
        add(inputs: Inputs.IFC.AddColumnDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class IFCDoors {
        private readonly ifcWorkerManager;
        addType(inputs: Inputs.IFC.AddDoorTypeDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        add(inputs: Inputs.IFC.AddDoorDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class IFCElements {
        private readonly ifcWorkerManager;
        add(inputs: Inputs.IFC.AddElementDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class IFCGeometry {
        private readonly ifcWorkerManager;
        recipe(inputs: Inputs.IFC.GeometryDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.Base.Recipe>;
        unsupported(inputs: Inputs.IFC.GeometryElementsDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.GeometryProblemDto[]>;
    }
    declare class IFCBitByBit {
        readonly model: IFCModels;
        readonly spatial: IFCSpatial;
        readonly spaces: IFCSpaces;
        readonly materials: IFCMaterials;
        readonly walls: IFCWalls;
        readonly openings: IFCOpenings;
        readonly doors: IFCDoors;
        readonly windows: IFCWindows;
        readonly slabs: IFCSlabs;
        readonly roofs: IFCRoofs;
        readonly elements: IFCElements;
        readonly site: IFCSite;
        readonly columns: IFCColumns;
        readonly beams: IFCBeams;
        readonly members: IFCMembers;
        readonly assemblies: IFCAssemblies;
        readonly properties: IFCProperties;
        readonly quantities: IFCQuantities;
        readonly geometry: IFCGeometry;
    }
    declare class IFCMaterials {
        private readonly ifcWorkerManager;
        add(inputs: Inputs.IFC.AddMaterialDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        addLayerSet(inputs: Inputs.IFC.AddLayerSetDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class IFCMembers {
        private readonly ifcWorkerManager;
        add(inputs: Inputs.IFC.AddMemberDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class IFCModels {
        private readonly ifcWorkerManager;
        create(inputs: Inputs.IFC.CreateModelDto): Promise<Inputs.IFC.IfcModelPointer>;
        read(inputs: Inputs.IFC.ReadModelDto): Promise<Inputs.IFC.IfcModelPointer>;
        upgradeToIfc4(inputs: Inputs.IFC.ModelDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        write(inputs: Inputs.IFC.WriteModelDto<Inputs.IFC.IfcModelPointer>): Promise<string>;
        writeBytes(inputs: Inputs.IFC.WriteModelDto<Inputs.IFC.IfcModelPointer>): Promise<Uint8Array>;
        summary(inputs: Inputs.IFC.ModelDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.ModelSummaryDto>;
        georeference(inputs: Inputs.IFC.ModelDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.GeoreferenceDto>;
        elements(inputs: Inputs.IFC.ElementsDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.ElementInfoDto[]>;
        element(inputs: Inputs.IFC.ElementDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.ElementInfoDto>;
        remove(inputs: Inputs.IFC.ElementDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        move(inputs: Inputs.IFC.MoveElementDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        setAttribute(inputs: Inputs.IFC.SetAttributeDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        getAttribute(inputs: Inputs.IFC.GetAttributeDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcAttributeValue>;
        globalIdOf(inputs: Inputs.IFC.GlobalIdOfDto<Inputs.IFC.IfcModelPointer>): Promise<string>;
    }
    declare class IFCOpenings {
        private readonly ifcWorkerManager;
        add(inputs: Inputs.IFC.AddOpeningDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        edit(inputs: Inputs.IFC.EditOpeningDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        addInSlab(inputs: Inputs.IFC.AddSlabOpeningDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class IFCProperties {
        private readonly ifcWorkerManager;
        addSet(inputs: Inputs.IFC.AddPropertySetDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        getSets(inputs: Inputs.IFC.ElementDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.PropertySetInfoDto[]>;
        setValues(inputs: Inputs.IFC.SetPropertyValuesDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        removeValues(inputs: Inputs.IFC.RemovePropertyValuesDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        removeSet(inputs: Inputs.IFC.RemovePropertySetDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class IFCQuantities {
        private readonly ifcWorkerManager;
        compute(inputs: Inputs.IFC.ComputeQuantitiesDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        get(inputs: Inputs.IFC.ElementDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.QuantitySetInfoDto[]>;
    }
    declare class IFCRoofs {
        private readonly ifcWorkerManager;
        add(inputs: Inputs.IFC.AddRoofDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class IFCSite {
        private readonly ifcWorkerManager;
        addTerrain(inputs: Inputs.IFC.AddTerrainDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        addTree(inputs: Inputs.IFC.AddTreeDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class IFCSlabs {
        private readonly ifcWorkerManager;
        add(inputs: Inputs.IFC.AddSlabDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class IFCSpaces {
        private readonly ifcWorkerManager;
        add(inputs: Inputs.IFC.AddSpaceDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        list(inputs: Inputs.IFC.SpacesDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.SpaceInfoDto[]>;
    }
    declare class IFCSpatial {
        private readonly ifcWorkerManager;
        addStorey(inputs: Inputs.IFC.AddStoreyDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        setElevation(inputs: Inputs.IFC.SetStoreyElevationDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        storeys(inputs: Inputs.IFC.ModelDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.StoreyInfoDto[]>;
    }
    declare class IFCWalls {
        private readonly ifcWorkerManager;
        add(inputs: Inputs.IFC.AddWallDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        connect(inputs: Inputs.IFC.ConnectWallsDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        disconnect(inputs: Inputs.IFC.ConnectWallsDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        edit(inputs: Inputs.IFC.EditWallDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        parameters(inputs: Inputs.IFC.WallDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.WallParametersDto>;
        clipByPlane(inputs: Inputs.IFC.ClipWallDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        clipByRoof(inputs: Inputs.IFC.ClipWallByRoofDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        addType(inputs: Inputs.IFC.AddWallTypeDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class IFCWindows {
        private readonly ifcWorkerManager;
        addType(inputs: Inputs.IFC.AddWindowTypeDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
        add(inputs: Inputs.IFC.AddWindowDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class BitByBitOCCT {
        occtWorkerManager: OCCTWorkerManager;
        occt: OCCT;
        constructor();
        init(occt: Worker): void;
    }
    declare class OCCTAnalysis {
        private readonly occWorkerManager;
        readonly curves: OCCTAnalysisCurves;
        readonly surfaces: OCCTAnalysisSurfaces;
        readonly measure: OCCTAnalysisMeasure;
        readonly clashes: OCCTAnalysisClashes;
        signatures(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeSignatures>;
    }
    declare class OCCTAnalysisClashes {
        private readonly occWorkerManager;
        betweenShapes(inputs: Inputs.OCCT.ClashesBetweenShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.Clash[]>;
        facesWithin(inputs: Inputs.OCCT.FacesWithinDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.Clash[]>;
        selfIntersections(inputs: Inputs.OCCT.SelfIntersectionsDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.Clash[]>;
    }
    declare class OCCTAnalysisCurves {
        private readonly occWorkerManager;
        closestPoints(inputs: Inputs.OCCT.ClosestPointsOnShapeFromPointsDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.CurveClosestPoint[]>;
        curvaturesAtParams(inputs: Inputs.OCCT.DataOnGeometryAtParamsDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.CurveCurvature[]>;
        curvaturesAtLengths(inputs: Inputs.OCCT.DataOnGeometryAtLengthsDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.CurveCurvature[]>;
        curvatureComb(inputs: Inputs.OCCT.CurvatureCombDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Polyline3[]>;
        kinks(inputs: Inputs.OCCT.CurveKinksDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.CurveKink[]>;
        extremesAlong(inputs: Inputs.OCCT.CurveExtremesAlongDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.CurveExtreme[]>;
        intersectCurves(inputs: Inputs.OCCT.IntersectCurvesDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.CurveIntersection[]>;
        intersectCurveWithFace(inputs: Inputs.OCCT.IntersectCurveWithFaceDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.CurveFaceIntersection[]>;
        curveType(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.curveTypeEnum>;
    }
    declare class OCCTAnalysisMeasure {
        private readonly occWorkerManager;
        tightBoundingBox(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.BoundingBoxPropsDto>;
        boundingBoxInFrame(inputs: Inputs.OCCT.BoundingBoxInFrameDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.OrientedBoundingBox>;
        orientedBoundingBox(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.OrientedBoundingBox>;
        principalFrame(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.PrincipalFrame>;
        extrema(inputs: Inputs.OCCT.TwoShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeExtremum[]>;
        angleBetween(inputs: Inputs.OCCT.TwoShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.AngleBetween>;
        dihedralAngle(inputs: Inputs.OCCT.DihedralAngleDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.DihedralAngle>;
        minCurvatureRadius(inputs: Inputs.OCCT.MinCurvatureRadiusDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.MinCurvatureRadius>;
    }
    declare class OCCTAnalysisSurfaces {
        private readonly occWorkerManager;
        closestPoints(inputs: Inputs.OCCT.ClosestPointsOnShapeFromPointsDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.FaceClosestPoint[]>;
        curvaturesOnUVs(inputs: Inputs.OCCT.DataOnUVsDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.FaceCurvature[]>;
        surfaceType(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.surfaceTypeEnum>;
    }
    declare class OCCTAssembly {
        readonly manager: OCCTAssemblyManager;
        readonly query: OCCTAssemblyQuery;
    }
    declare class OCCTAssemblyManager {
        private readonly occWorkerManager;
        createPart(inputs: Inputs.OCCT.CreateAssemblyPartDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.AssemblyPartDef<Inputs.OCCT.TopoDSShapePointer>>;
        createAssemblyNode(inputs: Inputs.OCCT.CreateAssemblyNodeDto): Promise<Models.OCCT.AssemblyNodeDef>;
        createImportedPart(inputs: Inputs.OCCT.CreateImportedPartDto): Promise<Models.OCCT.AssemblyLoadedPartDef>;
        createInstanceNode(inputs: Inputs.OCCT.CreateInstanceNodeDto): Promise<Models.OCCT.AssemblyNodeDef>;
        createPartUpdate(inputs: Inputs.OCCT.CreatePartUpdateDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.AssemblyPartUpdateDef<Inputs.OCCT.TopoDSShapePointer>>;
        combineStructure(inputs: Inputs.OCCT.CombineAssemblyStructureDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.AssemblyStructureDef<Inputs.OCCT.TopoDSShapePointer>>;
        buildAssemblyDocument(inputs: Inputs.OCCT.BuildAssemblyDocumentDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TDocStdDocumentPointer>): Promise<Inputs.OCCT.TDocStdDocumentPointer>;
        loadStepToDoc(inputs: Inputs.OCCT.LoadStepToDocDto): Promise<Inputs.OCCT.TDocStdDocumentPointer>;
        loadGltfToDoc(inputs: Inputs.OCCT.LoadGltfToDocDto): Promise<Inputs.OCCT.TDocStdDocumentPointer>;
        loadObjToDoc(inputs: Inputs.OCCT.LoadObjToDocDto): Promise<Inputs.OCCT.TDocStdDocumentPointer>;
        setDocLabelColor(inputs: Inputs.OCCT.SetDocLabelColorDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Inputs.OCCT.TDocStdDocumentPointer>;
        setDocLabelName(inputs: Inputs.OCCT.SetDocLabelNameDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Inputs.OCCT.TDocStdDocumentPointer>;
        setDocLabelColors(inputs: Inputs.OCCT.SetDocLabelColorsDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Inputs.OCCT.TDocStdDocumentPointer>;
        setDocLabelNames(inputs: Inputs.OCCT.SetDocLabelNamesDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Inputs.OCCT.TDocStdDocumentPointer>;
        createPmiShape(inputs: Inputs.OCCT.PmiShapeDto): Promise<Inputs.OCCT.PmiShapeDto>;
        createPmiDimension(inputs: Inputs.OCCT.PmiDimensionDto): Promise<Inputs.OCCT.PmiDimensionDto>;
        createPmiDatum(inputs: Inputs.OCCT.PmiDatumDto): Promise<Inputs.OCCT.PmiDatumDto>;
        createPmiTolerance(inputs: Inputs.OCCT.PmiToleranceDto): Promise<Inputs.OCCT.PmiToleranceDto>;
        addDocumentPmi(inputs: Inputs.OCCT.AddDocumentPmiDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Inputs.OCCT.TDocStdDocumentPointer>;
        removeDocumentPmi(inputs: Inputs.OCCT.RemoveDocumentPmiDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Inputs.OCCT.TDocStdDocumentPointer>;
        exportDocumentToStep(inputs: Inputs.OCCT.ExportDocumentToStepDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Uint8Array>;
        exportDocumentToGltf(inputs: Inputs.OCCT.ExportDocumentToGltfDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Uint8Array>;
        exportDocumentToGltfWithDraco(inputs: Inputs.OCCT.ExportDocumentToGltfWithDracoDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Uint8Array>;
        exportDocumentToObj(inputs: Inputs.OCCT.ExportDocumentToObjDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Models.OCCT.ObjFiles>;
        exportDocumentToPly(inputs: Inputs.OCCT.ExportDocumentToPlyDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<string>;
        private downloadFile;
        deleteDocument(inputs: Inputs.OCCT.DocumentQueryDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<void>;
    }
    declare class OCCTAssemblyQuery {
        private readonly occWorkerManager;
        getDocumentParts(inputs: Inputs.OCCT.DocumentQueryDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Models.OCCT.DocumentPartInfo[]>;
        getShapeFromLabel(inputs: Inputs.OCCT.DocumentLabelQueryDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        getLabelColor(inputs: Inputs.OCCT.DocumentLabelQueryDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Models.OCCT.LabelColorInfo>;
        getLabelTransform(inputs: Inputs.OCCT.DocumentLabelQueryDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Models.OCCT.LabelTransformInfo>;
        getLabelInfo(inputs: Inputs.OCCT.DocumentLabelQueryDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Models.OCCT.LabelInfo>;
        getAssemblyHierarchy(inputs: Inputs.OCCT.DocumentQueryDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Models.OCCT.AssemblyHierarchyResult>;
        getDocumentPmi(inputs: Inputs.OCCT.DocumentQueryDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Models.OCCT.DocumentPmi>;
        getDocumentAnnotations(inputs: Inputs.OCCT.DocumentAnnotationsDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Models.OCCT.DocumentAnnotations>;
    }
    declare class OCCTBooleans {
        private readonly occWorkerManager;
        union(inputs: Inputs.OCCT.UnionDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        unionWithHistory(inputs: Inputs.OCCT.UnionDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        difference(inputs: Inputs.OCCT.DifferenceDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        differenceWithHistory(inputs: Inputs.OCCT.DifferenceDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        intersection(inputs: Inputs.OCCT.IntersectionDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        intersectionWithHistory(inputs: Inputs.OCCT.IntersectionDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        meshMeshIntersectionWires(inputs: Inputs.OCCT.MeshMeshIntersectionTwoShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        meshMeshIntersectionPoints(inputs: Inputs.OCCT.MeshMeshIntersectionTwoShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3[][]>;
        meshMeshIntersectionOfShapesWires(inputs: Inputs.OCCT.MeshMeshesIntersectionOfShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        meshMeshIntersectionOfShapesPoints(inputs: Inputs.OCCT.MeshMeshesIntersectionOfShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3[][]>;
    }
    declare class OCCTBrepGraph {
        private readonly occWorkerManager;
        analyze(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.BRepGraphAnalysis>;
        faceAdjacency(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.BRepGraphFaceAdjacencyResult>;
        edgeFaceMap(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.BRepGraphEdgeFaceMapResult>;
        vertexEdgeMap(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.BRepGraphVertexEdgeMapResult>;
        faceInfo(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.BRepGraphFaceInfoResult>;
        edgeInfo(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.BRepGraphEdgeInfoResult>;
        containment(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.BRepGraphContainmentResult>;
        wireInfo(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.BRepGraphWireInfoResult>;
        assembly(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.BRepGraphAssemblyResult>;
        validate(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.BRepGraphValidationResult>;
        dump(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.BRepGraphDumpResult>;
        reconstruct(inputs: Inputs.OCCT.BRepGraphReconstructDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        nodeOfShape(inputs: Inputs.OCCT.BRepGraphNodeOfShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.BRepGraphNodeLookup>;
    }
    declare class OCCTCorners {
        private readonly occWorkerManager;
        filletCornerByPoint(inputs: Inputs.OCCT.FilletCornerByPointDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        chamferCornerByPoint(inputs: Inputs.OCCT.ChamferCornerByPointDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        classifyCornerByPoint(inputs: Inputs.OCCT.ClassifyCornerByPointDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.CornerByPointReport>;
        cornerByPointReport(inputs: Inputs.OCCT.FilletCornerByPointDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.CornerByPointReport>;
    }
    declare class OCCTDesign {
        private readonly occWorkerManager;
        validate(inputs: Inputs.OCCT.DesignDocumentDto): Promise<Models.OCCT.DesignIssue[]>;
        versionOf(inputs: Inputs.OCCT.DesignDocumentDto): Promise<string>;
        build(inputs: Inputs.OCCT.DesignBuildDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.DesignBuildResult<Inputs.OCCT.TopoDSShapePointer>>;
        buildWithScripts(inputs: Inputs.OCCT.DesignBuildDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.DesignBuildResult<Inputs.OCCT.TopoDSShapePointer>>;
        withHints(inputs: Inputs.OCCT.DesignBuildDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.DesignPartDocument>;
        toTypeScript(inputs: Inputs.OCCT.DesignBuildDto<Inputs.OCCT.TopoDSShapePointer>): Promise<string>;
        clashes(inputs: Inputs.OCCT.DesignClashesDto): Promise<Models.OCCT.DesignClash[]>;
        probeFillet(inputs: Inputs.OCCT.DesignProbeFilletDto): Promise<Models.OCCT.DesignFilletProbe>;
        referenceFor(inputs: Inputs.OCCT.DesignReferenceForDto): Promise<Models.OCCT.DesignReferenceFound>;
        fromStep(inputs: Inputs.OCCT.DesignFromStepDto): Promise<Models.OCCT.DesignFromStep>;
        section(inputs: Inputs.OCCT.DesignSectionDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.DesignSection<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTDimensions {
        private readonly occWorkerManager;
        simpleLinearLengthDimension(inputs: Inputs.OCCT.SimpleLinearLengthDimensionDto): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        simpleAngularDimension(inputs: Inputs.OCCT.SimpleAngularDimensionDto): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        pinWithLabel(inputs: Inputs.OCCT.PinWithLabelDto): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
    }
    declare class OCCTDraft {
        private readonly occWorkerManager;
        draftAngle(inputs: Inputs.OCCT.DraftAngleDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        draftAngleWithHistory(inputs: Inputs.OCCT.DraftAngleDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        makeDraft(inputs: Inputs.OCCT.MakeDraftDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        makeDraftWithHistory(inputs: Inputs.OCCT.MakeDraftDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        makeDraftToShape(inputs: Inputs.OCCT.MakeDraftToShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        makeDraftToShapeWithHistory(inputs: Inputs.OCCT.MakeDraftToShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTFabrication {
        readonly sheetMetal: OCCTSheetMetal;
    }
    declare class OCCTSheetMetalCreate {
        private readonly occWorkerManager;
        bendTableRow(inputs: Inputs.OCCT.SheetMetalBendTableRowDto): Promise<Inputs.OCCT.SheetMetalBendTableRowDto>;
        flangeSegment(inputs: Inputs.OCCT.SheetMetalFlangeSegmentDto): Promise<Inputs.OCCT.SheetMetalFlangeSegmentDto>;
    }
    declare class OCCTSheetMetal {
        private readonly occWorkerManager;
        readonly create: OCCTSheetMetalCreate;
        plate(inputs: Inputs.OCCT.SheetMetalPlateDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        contour(inputs: Inputs.OCCT.SheetMetalContourDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        loft(inputs: Inputs.OCCT.SheetMetalLoftDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        sweep(inputs: Inputs.OCCT.SheetMetalSweepDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        flange(inputs: Inputs.OCCT.SheetMetalFlangeDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer, Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSWirePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        flanges(inputs: Inputs.OCCT.SheetMetalFlangesDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        hem(inputs: Inputs.OCCT.SheetMetalHemDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        bend(inputs: Inputs.OCCT.SheetMetalBendDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        lance(inputs: Inputs.OCCT.SheetMetalLanceDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        join(inputs: Inputs.OCCT.SheetMetalJoinDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        closeCorner(inputs: Inputs.OCCT.SheetMetalCloseCornerDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        rip(inputs: Inputs.OCCT.SheetMetalRipDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        ripEdge(inputs: Inputs.OCCT.SheetMetalRipEdgeDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        tab(inputs: Inputs.OCCT.SheetMetalTabDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        cut(inputs: Inputs.OCCT.SheetMetalCutDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer, Inputs.OCCT.TopoDSWirePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        roundCorners(inputs: Inputs.OCCT.SheetMetalRoundCornersDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        transform(inputs: Inputs.OCCT.SheetMetalTransformDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        form(inputs: Inputs.OCCT.SheetMetalFormDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer, Inputs.OCCT.TopoDSWirePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        gusset(inputs: Inputs.OCCT.SheetMetalGussetDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        check(inputs: Inputs.OCCT.SheetMetalPartDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.SheetCheckReport>;
        regionNames(inputs: Inputs.OCCT.SheetMetalPartDto<Inputs.OCCT.TopoDSShapePointer>): Promise<string[]>;
        bendNames(inputs: Inputs.OCCT.SheetMetalPartDto<Inputs.OCCT.TopoDSShapePointer>): Promise<string[]>;
        insideFace(inputs: Inputs.OCCT.SheetMetalRegionDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        outsideFace(inputs: Inputs.OCCT.SheetMetalRegionDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        insideEdgeNearest(inputs: Inputs.OCCT.SheetMetalEdgeNearestDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        insideEdgeToward(inputs: Inputs.OCCT.SheetMetalEdgeTowardDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        endFaceToward(inputs: Inputs.OCCT.SheetMetalEndFaceTowardDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        edgeBetween(inputs: Inputs.OCCT.SheetMetalEdgeBetweenDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        facesOfRole(inputs: Inputs.OCCT.SheetMetalRoleDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSFacePointer[]>;
        colorByKind(inputs: Inputs.OCCT.SheetMetalColorByKindDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.SheetPart<Inputs.OCCT.TopoDSShapePointer>>;
        bendLines(inputs: Inputs.OCCT.SheetMetalBendLinesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
    }
    declare class OCCTFeatures {
        private readonly occWorkerManager;
        holes(inputs: Inputs.OCCT.HolesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        holesWithHistory(inputs: Inputs.OCCT.HolesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        counterboredHoles(inputs: Inputs.OCCT.CounterboredHolesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        counterboredHolesWithHistory(inputs: Inputs.OCCT.CounterboredHolesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        countersunkHoles(inputs: Inputs.OCCT.CountersunkHolesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        countersunkHolesWithHistory(inputs: Inputs.OCCT.CountersunkHolesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        removeFaces(inputs: Inputs.OCCT.RemoveFacesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        removeFacesWithHistory(inputs: Inputs.OCCT.RemoveFacesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        pushPullFaces(inputs: Inputs.OCCT.PushPullFacesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        pushPullFacesWithHistory(inputs: Inputs.OCCT.PushPullFacesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        boss(inputs: Inputs.OCCT.PrismFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        bossWithHistory(inputs: Inputs.OCCT.PrismFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        pocket(inputs: Inputs.OCCT.PrismFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        pocketWithHistory(inputs: Inputs.OCCT.PrismFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        taperedBoss(inputs: Inputs.OCCT.TaperedPrismFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        taperedBossWithHistory(inputs: Inputs.OCCT.TaperedPrismFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        taperedPocket(inputs: Inputs.OCCT.TaperedPrismFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        taperedPocketWithHistory(inputs: Inputs.OCCT.TaperedPrismFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        revolvedBoss(inputs: Inputs.OCCT.RevolvedFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        revolvedBossWithHistory(inputs: Inputs.OCCT.RevolvedFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        revolvedPocket(inputs: Inputs.OCCT.RevolvedFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        revolvedPocketWithHistory(inputs: Inputs.OCCT.RevolvedFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        rib(inputs: Inputs.OCCT.RibFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        ribWithHistory(inputs: Inputs.OCCT.RibFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        groove(inputs: Inputs.OCCT.RibFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        grooveWithHistory(inputs: Inputs.OCCT.RibFeatureDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTFillets {
        private readonly occWorkerManager;
        filletEdges(inputs: Inputs.OCCT.FilletDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        filletEdgesWithHistory(inputs: Inputs.OCCT.FilletDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        filletEdgesList(inputs: Inputs.OCCT.FilletEdgesListDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        filletEdgesListWithHistory(inputs: Inputs.OCCT.FilletEdgesListDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        filletEdgesListOneRadius(inputs: Inputs.OCCT.FilletEdgesListOneRadiusDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        filletEdgesListOneRadiusWithHistory(inputs: Inputs.OCCT.FilletEdgesListOneRadiusDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        filletEdgeVariableRadius(inputs: Inputs.OCCT.FilletEdgeVariableRadiusDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        filletEdgeVariableRadiusWithHistory(inputs: Inputs.OCCT.FilletEdgeVariableRadiusDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        filletEdgesSameVariableRadius(inputs: Inputs.OCCT.FilletEdgesSameVariableRadiusDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        filletEdgesSameVariableRadiusWithHistory(inputs: Inputs.OCCT.FilletEdgesSameVariableRadiusDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        filletEdgesVariableRadius(inputs: Inputs.OCCT.FilletEdgesVariableRadiusDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        filletEdgesVariableRadiusWithHistory(inputs: Inputs.OCCT.FilletEdgesVariableRadiusDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        fillet3DWire(inputs: Inputs.OCCT.Fillet3DWireDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        fillet3DWires(inputs: Inputs.OCCT.Fillet3DWiresDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        chamferEdges(inputs: Inputs.OCCT.ChamferDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        chamferEdgesWithHistory(inputs: Inputs.OCCT.ChamferDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        chamferEdgesList(inputs: Inputs.OCCT.ChamferEdgesListDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        chamferEdgesListWithHistory(inputs: Inputs.OCCT.ChamferEdgesListDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        chamferEdgeTwoDistances(inputs: Inputs.OCCT.ChamferEdgeTwoDistancesDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        chamferEdgeTwoDistancesWithHistory(inputs: Inputs.OCCT.ChamferEdgeTwoDistancesDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        chamferEdgesTwoDistances(inputs: Inputs.OCCT.ChamferEdgesTwoDistancesDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        chamferEdgesTwoDistancesWithHistory(inputs: Inputs.OCCT.ChamferEdgesTwoDistancesDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        chamferEdgesTwoDistancesLists(inputs: Inputs.OCCT.ChamferEdgesTwoDistancesListsDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        chamferEdgesTwoDistancesListsWithHistory(inputs: Inputs.OCCT.ChamferEdgesTwoDistancesListsDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        chamferEdgeDistAngle(inputs: Inputs.OCCT.ChamferEdgeDistAngleDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        chamferEdgeDistAngleWithHistory(inputs: Inputs.OCCT.ChamferEdgeDistAngleDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        chamferEdgesDistAngle(inputs: Inputs.OCCT.ChamferEdgesDistAngleDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        chamferEdgesDistAngleWithHistory(inputs: Inputs.OCCT.ChamferEdgesDistAngleDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        chamferEdgesDistsAngles(inputs: Inputs.OCCT.ChamferEdgesDistsAnglesDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        chamferEdgesDistsAnglesWithHistory(inputs: Inputs.OCCT.ChamferEdgesDistsAnglesDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        fillet2d(inputs: Inputs.OCCT.FilletDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        fillet2dShapes(inputs: Inputs.OCCT.FilletShapesDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        filletTwoEdgesInPlaneIntoAWire(inputs: Inputs.OCCT.FilletTwoEdgesInPlaneDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        chamfer2dVertices(inputs: Inputs.OCCT.Chamfer2dVertexDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer | Inputs.OCCT.TopoDSWirePointer>;
    }
    declare class OCCTCurves {
        private readonly occWorkerManager;
        geom2dEllipse(inputs: Inputs.OCCT.Geom2dEllipseDto): Promise<Inputs.OCCT.Geom2dCurvePointer>;
        geom2dTrimmedCurve(inputs: Inputs.OCCT.Geom2dTrimmedCurveDto<Inputs.OCCT.Geom2dCurvePointer>): Promise<Inputs.OCCT.Geom2dCurvePointer>;
        geom2dSegment(inputs: Inputs.OCCT.Geom2dSegmentDto): Promise<Inputs.OCCT.Geom2dCurvePointer>;
        get2dPointFrom2dCurveOnParam(inputs: Inputs.OCCT.DataOnGeometryAtParamDto<Inputs.OCCT.Geom2dCurvePointer>): Promise<Inputs.Base.Point2>;
        geomCircleCurve(inputs: Inputs.OCCT.CircleDto): Promise<Inputs.OCCT.GeomCurvePointer>;
        geomEllipseCurve(inputs: Inputs.OCCT.EllipseDto): Promise<Inputs.OCCT.GeomCurvePointer>;
    }
    declare class OCCTGeom {
        readonly curves: OCCTCurves;
        readonly surfaces: OCCTSurfaces;
    }
    declare class OCCTSurfaces {
        private readonly occWorkerManager;
        cylindricalSurface(inputs: Inputs.OCCT.GeomCylindricalSurfaceDto): Promise<Inputs.OCCT.GeomSurfacePointer>;
        surfaceFromFace(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.GeomSurfacePointer>;
    }
    declare class OCCTIO {
        readonly occWorkerManager: OCCTWorkerManager;
        saveShapeSTEP(inputs: Inputs.OCCT.SaveStepDto<Inputs.OCCT.TopoDSShapePointer>): Promise<void>;
        saveShapeSTEPAndReturn(inputs: Inputs.OCCT.SaveStepDto<Inputs.OCCT.TopoDSShapePointer>): Promise<string>;
        saveShapeStl(inputs: Inputs.OCCT.SaveStlDto<Inputs.OCCT.TopoDSShapePointer>): Promise<void>;
        saveShapeStlAndReturn(inputs: Inputs.OCCT.SaveStlDto<Inputs.OCCT.TopoDSShapePointer>): Promise<string | Uint8Array>;
        private downloadStep;
        private downloadStl;
        saveShapeBrep(inputs: Inputs.OCCT.SaveBrepDto<Inputs.OCCT.TopoDSShapePointer>): Promise<void>;
        saveShapeBrepAndReturn(inputs: Inputs.OCCT.SaveBrepDto<Inputs.OCCT.TopoDSShapePointer>): Promise<string>;
        saveShapeBrepBinary(inputs: Inputs.OCCT.SaveBrepBinaryDto<Inputs.OCCT.TopoDSShapePointer>): Promise<void>;
        saveShapeBrepBinaryAndReturn(inputs: Inputs.OCCT.SaveBrepBinaryDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Uint8Array>;
        saveShapeObj(inputs: Inputs.OCCT.SaveObjDto<Inputs.OCCT.TopoDSShapePointer>): Promise<void>;
        saveShapeObjAndReturn(inputs: Inputs.OCCT.SaveObjDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ObjFiles>;
        saveShapePly(inputs: Inputs.OCCT.SavePlyDto<Inputs.OCCT.TopoDSShapePointer>): Promise<void>;
        saveShapePlyAndReturn(inputs: Inputs.OCCT.SavePlyDto<Inputs.OCCT.TopoDSShapePointer>): Promise<string>;
        saveShapeSvg(inputs: Inputs.OCCT.SaveSvgDto<Inputs.OCCT.TopoDSShapePointer>): Promise<void>;
        saveShapeSvgAndReturn(inputs: Inputs.OCCT.SaveSvgDto<Inputs.OCCT.TopoDSShapePointer>): Promise<string>;
        private downloadObj;
        private downloadFile;
        svgLayer(inputs: Inputs.OCCT.SvgLayerDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.SvgLayerDto<Inputs.OCCT.TopoDSShapePointer>>;
        svgCreate(inputs: Inputs.OCCT.SvgLayersDto<Inputs.OCCT.TopoDSShapePointer>): Promise<string>;
        saveShapeDxf(inputs: Inputs.OCCT.SaveDxfDto<Inputs.OCCT.TopoDSShapePointer>): Promise<void>;
        saveShapeDxfAndReturn(inputs: Inputs.OCCT.SaveDxfDto<Inputs.OCCT.TopoDSShapePointer>): Promise<string>;
        fileLengthUnit(inputs: Inputs.OCCT.FileLengthUnitDto): Promise<Inputs.Base.unitOfLengthEnum | undefined>;
        loadStl(inputs: Inputs.OCCT.LoadStlDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        loadBrep(inputs: Inputs.OCCT.LoadBrepDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        loadBrepBinary(inputs: Inputs.OCCT.LoadBrepBinaryDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        shapeToDxfPaths(inputs: Inputs.OCCT.ShapeToDxfPathsDto<Inputs.OCCT.TopoDSShapePointer>): Promise<IO.DrawingPathDto[]>;
        dxfPathsWithLayer(inputs: Inputs.OCCT.DxfPathsWithLayerDto): Promise<IO.DrawingPartDto>;
        dxfCreate(inputs: Inputs.OCCT.DxfPathsPartsListDto): Promise<string>;
        loadDxf(inputs: Inputs.OCCT.LoadDxfDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        loadDxfStructured(inputs: Inputs.OCCT.LoadDxfDto): Promise<Inputs.OCCT.DxfShapesResult<Inputs.OCCT.TopoDSShapePointer>>;
        convertStepToGltf(inputs: Inputs.OCCT.ConvertStepToGltfDto): Promise<Uint8Array>;
        convertStepToGltfAdvanced(inputs: Inputs.OCCT.ConvertStepToGltfAdvancedDto): Promise<Uint8Array>;
        convertStepToGltfWithDraco(inputs: Inputs.OCCT.ConvertStepToGltfWithDracoDto): Promise<Uint8Array>;
        convertStepToGltfAdvancedWithDraco(inputs: Inputs.OCCT.ConvertStepToGltfAdvancedWithDracoDto): Promise<Uint8Array>;
        parseStepToJson(inputs: Inputs.OCCT.ParseStepAssemblyToJsonDto): Promise<Models.OCCT.AssemblyJsonResult>;
    }
    declare class OCCT {
        readonly occWorkerManager: OCCTWorkerManager;
        readonly shapes: OCCTShapes;
        readonly geom: OCCTGeom;
        readonly fillets: OCCTFillets;
        readonly transforms: OCCTTransforms;
        readonly operations: OCCTOperations;
        readonly booleans: OCCTBooleans;
        readonly dimensions: OCCTDimensions;
        readonly shapeFix: OCCTShapeFix;
        readonly assembly: OCCTAssembly;
        readonly brepGraph: OCCTBrepGraph;
        readonly corners: OCCTCorners;
        readonly draft: OCCTDraft;
        readonly features: OCCTFeatures;
        readonly select: OCCTSelect;
        readonly analysis: OCCTAnalysis;
        readonly io: OCCTIO;
        readonly path: OCCTPath;
        readonly sketch: OCCTSketch;
        readonly parts: OCCTParts;
        readonly fabrication: OCCTFabrication;
        readonly patterns: OCCTPatterns;
        readonly svg: OCCTSVG;
        readonly design: OCCTDesign;
        readonly recipes: OCCTRecipes;
        shapeFacesToPolygonPoints(inputs: Inputs.OCCT.ShapeFacesToPolygonPointsDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3[][]>;
        shapeToMesh(inputs: Inputs.OCCT.ShapeToMeshDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.DecomposedMeshDto>;
        shapeToManifoldMesh(inputs: Inputs.OCCT.ShapeToManifoldMeshDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.DecomposedManifoldMeshDto>;
        shapesToMeshes(inputs: Inputs.OCCT.ShapesToMeshesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.DecomposedMeshDto[]>;
        docToMesh(inputs: Inputs.OCCT.DocToMeshDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Inputs.OCCT.DecomposedMeshDto>;
        docToMeshes(inputs: Inputs.OCCT.DocToMeshesDto<Inputs.OCCT.TDocStdDocumentPointer>): Promise<Inputs.OCCT.DecomposedMeshDto[]>;
        deleteShape(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<void>;
        deleteShapes(inputs: Inputs.OCCT.ShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<void>;
        cleanAllCache(): Promise<void>;
    }
    declare class OCCTOperations {
        private readonly occWorkerManager;
        loft(inputs: Inputs.OCCT.LoftDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        loftWithHistory(inputs: Inputs.OCCT.LoftDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        loftAdvanced(inputs: Inputs.OCCT.LoftAdvancedDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        loftAdvancedWithHistory(inputs: Inputs.OCCT.LoftAdvancedDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        closestPointsBetweenTwoShapes(inputs: Inputs.OCCT.ClosestPointsBetweenTwoShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3[]>;
        closestPointsOnShapeFromPoints(inputs: Inputs.OCCT.ClosestPointsOnShapeFromPointsDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3[]>;
        closestPointsOnShapesFromPoints(inputs: Inputs.OCCT.ClosestPointsOnShapesFromPointsDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3[]>;
        distancesToShapeFromPoints(inputs: Inputs.OCCT.ClosestPointsOnShapeFromPointsDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        boundingBoxOfShape(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.BoundingBoxPropsDto>;
        boundingBoxMinOfShape(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3>;
        boundingBoxMaxOfShape(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3>;
        boundingBoxCenterOfShape(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3>;
        boundingBoxSizeOfShape(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Vector3>;
        boundingBoxShapeOfShape(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        boundingSphereOfShape(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.BoundingSpherePropsDto>;
        boundingSphereCenterOfShape(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3>;
        boundingSphereRadiusOfShape(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number>;
        boundingSphereShapeOfShape(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        extrude(inputs: Inputs.OCCT.ExtrudeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        extrudeWithHistory(inputs: Inputs.OCCT.ExtrudeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        extrudeShapes(inputs: Inputs.OCCT.ExtrudeShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        splitShapeWithShapes(inputs: Inputs.OCCT.SplitDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        splitShapeWithShapesWithHistory(inputs: Inputs.OCCT.SplitDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        revolve(inputs: Inputs.OCCT.RevolveDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        revolveWithHistory(inputs: Inputs.OCCT.RevolveDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        rotatedExtrude(inputs: Inputs.OCCT.RotationExtrudeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        rotatedExtrudeWithHistory(inputs: Inputs.OCCT.RotationExtrudeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        pipe(inputs: Inputs.OCCT.ShapeShapesDto<Inputs.OCCT.TopoDSWirePointer, Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        pipeWithHistory(inputs: Inputs.OCCT.ShapeShapesDto<Inputs.OCCT.TopoDSWirePointer, Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        pipePolylineWireNGon(inputs: Inputs.OCCT.PipePolygonWireNGonDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        pipePolylineWireNGonWithHistory(inputs: Inputs.OCCT.PipePolygonWireNGonDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        pipeWiresCylindrical(inputs: Inputs.OCCT.PipeWiresCylindricalDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        pipeWireCylindrical(inputs: Inputs.OCCT.PipeWireCylindricalDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        pipeWireCylindricalWithHistory(inputs: Inputs.OCCT.PipeWireCylindricalDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        sweepEvolved(inputs: Inputs.OCCT.SweepEvolvedDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSFacePointer, Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        pipeWithScaling(inputs: Inputs.OCCT.PipeWithScalingDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        offset(inputs: Inputs.OCCT.OffsetDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        offsetWithHistory(inputs: Inputs.OCCT.OffsetDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        offsetAdv(inputs: Inputs.OCCT.OffsetAdvancedDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        offsetAdvWithHistory(inputs: Inputs.OCCT.OffsetAdvancedDto<Inputs.OCCT.TopoDSShapePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        makeThickSolidSimple(inputs: Inputs.OCCT.ThisckSolidSimpleDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        makeThickSolidSimpleWithHistory(inputs: Inputs.OCCT.ThisckSolidSimpleDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        makeThickSolidByJoin(inputs: Inputs.OCCT.ThickSolidByJoinDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        makeThickSolidByJoinWithHistory(inputs: Inputs.OCCT.ThickSolidByJoinDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        thickenPlanarShell(inputs: Inputs.OCCT.ThickenPlanarShellDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        thickenPlanarShellWithReport(inputs: Inputs.OCCT.ThickenPlanarShellDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithPlanarThickeningReport<Inputs.OCCT.TopoDSShapePointer>>;
        slice(inputs: Inputs.OCCT.SliceDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        sliceInStepPattern(inputs: Inputs.OCCT.SliceInStepPatternDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        sectionWires(inputs: Inputs.OCCT.SectionWiresDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        sliceByFrames(inputs: Inputs.OCCT.SliceByFramesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer[]>;
        splitByFrame(inputs: Inputs.OCCT.SplitByFrameDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.SplitByFrameResult<Inputs.OCCT.TopoDSCompoundPointer>>;
        sectionByFrames(inputs: Inputs.OCCT.SectionByFramesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer[][]>;
        cutByFrames(inputs: Inputs.OCCT.CutByFramesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer[]>;
        hatchedSectionByFrame(inputs: Inputs.OCCT.HatchedSectionByFrameDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.HatchedSection<Inputs.OCCT.TopoDSShapePointer>>;
        splitFaceByWires(inputs: Inputs.OCCT.SplitFaceByWiresDto<Inputs.OCCT.TopoDSFacePointer, Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSFacePointer[]>;
        offset3DWire(inputs: Inputs.OCCT.Offset3DWireDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        hiddenLines(inputs: Inputs.OCCT.HiddenLinesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.HiddenLinesResult<Inputs.OCCT.TopoDSCompoundPointer>>;
        hiddenLinesByKind(inputs: Inputs.OCCT.HiddenLinesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.HiddenLinesByKindResult<Inputs.OCCT.TopoDSCompoundPointer>>;
    }
    declare class OCCTBearingsAnsi {
        private readonly occWorkerManager;
        ballBearing(inputs: Inputs.OCCT.AnsiBallBearingDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        ballBearingWithRoles(inputs: Inputs.OCCT.AnsiBallBearingDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTBearings {
        readonly iso: OCCTBearingsIso;
        readonly ansi: OCCTBearingsAnsi;
    }
    declare class OCCTBearingsIso {
        private readonly occWorkerManager;
        ballBearing(inputs: Inputs.OCCT.IsoBallBearingDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        ballBearingWithRoles(inputs: Inputs.OCCT.IsoBallBearingDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTFastenersAnsi {
        private readonly occWorkerManager;
        socketHeadCapScrew(inputs: Inputs.OCCT.AnsiSocketHeadCapScrewDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        socketHeadCapScrewWithRoles(inputs: Inputs.OCCT.AnsiSocketHeadCapScrewDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        flatHeadScrew(inputs: Inputs.OCCT.AnsiFlatHeadScrewDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        flatHeadScrewWithRoles(inputs: Inputs.OCCT.AnsiFlatHeadScrewDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        hexBolt(inputs: Inputs.OCCT.AnsiHexBoltDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        hexBoltWithRoles(inputs: Inputs.OCCT.AnsiHexBoltDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        flangeBolt(inputs: Inputs.OCCT.AnsiFlangeBoltDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        flangeBoltWithRoles(inputs: Inputs.OCCT.AnsiFlangeBoltDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        hexNut(inputs: Inputs.OCCT.AnsiHexNutDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        hexNutWithRoles(inputs: Inputs.OCCT.AnsiHexNutDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        flangeNut(inputs: Inputs.OCCT.AnsiFlangeNutDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        flangeNutWithRoles(inputs: Inputs.OCCT.AnsiFlangeNutDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        washer(inputs: Inputs.OCCT.AnsiWasherDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        washerWithRoles(inputs: Inputs.OCCT.AnsiWasherDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        setScrew(inputs: Inputs.OCCT.AnsiSetScrewDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        setScrewWithRoles(inputs: Inputs.OCCT.AnsiSetScrewDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTFasteners {
        private readonly occWorkerManager;
        readonly iso: OCCTFastenersIso;
        readonly ansi: OCCTFastenersAnsi;
        dowelPin(inputs: Inputs.OCCT.DowelPinDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        dowelPinWithRoles(inputs: Inputs.OCCT.DowelPinDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTFastenersIso {
        private readonly occWorkerManager;
        socketHeadCapScrew(inputs: Inputs.OCCT.IsoSocketHeadCapScrewDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        socketHeadCapScrewWithRoles(inputs: Inputs.OCCT.IsoSocketHeadCapScrewDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        flatHeadScrew(inputs: Inputs.OCCT.IsoFlatHeadScrewDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        flatHeadScrewWithRoles(inputs: Inputs.OCCT.IsoFlatHeadScrewDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        hexBolt(inputs: Inputs.OCCT.IsoHexBoltDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        hexBoltWithRoles(inputs: Inputs.OCCT.IsoHexBoltDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        flangeBolt(inputs: Inputs.OCCT.IsoFlangeBoltDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        flangeBoltWithRoles(inputs: Inputs.OCCT.IsoFlangeBoltDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        hexNut(inputs: Inputs.OCCT.IsoHexNutDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        hexNutWithRoles(inputs: Inputs.OCCT.IsoHexNutDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        flangeNut(inputs: Inputs.OCCT.IsoFlangeNutDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        flangeNutWithRoles(inputs: Inputs.OCCT.IsoFlangeNutDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        washer(inputs: Inputs.OCCT.IsoWasherDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        washerWithRoles(inputs: Inputs.OCCT.IsoWasherDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        setScrew(inputs: Inputs.OCCT.IsoSetScrewDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        setScrewWithRoles(inputs: Inputs.OCCT.IsoSetScrewDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTGears {
        private readonly occWorkerManager;
        spurGearProfile(inputs: Inputs.OCCT.SpurGearProfileDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        spurGear(inputs: Inputs.OCCT.SpurGearDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        spurGearWithRoles(inputs: Inputs.OCCT.SpurGearDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        helicalGear(inputs: Inputs.OCCT.HelicalGearDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        helicalGearWithRoles(inputs: Inputs.OCCT.HelicalGearDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        bevelGear(inputs: Inputs.OCCT.BevelGearDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        bevelGearWithRoles(inputs: Inputs.OCCT.BevelGearDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        ringGearProfile(inputs: Inputs.OCCT.RingGearProfileDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        ringGear(inputs: Inputs.OCCT.RingGearDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        ringGearWithRoles(inputs: Inputs.OCCT.RingGearDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        rackProfile(inputs: Inputs.OCCT.RackProfileDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        rack(inputs: Inputs.OCCT.RackDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        rackWithRoles(inputs: Inputs.OCCT.RackDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTKeysAnsi {
        private readonly occWorkerManager;
        parallelKey(inputs: Inputs.OCCT.AnsiParallelKeyDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        parallelKeyWithRoles(inputs: Inputs.OCCT.AnsiParallelKeyDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTKeysDin {
        private readonly occWorkerManager;
        parallelKey(inputs: Inputs.OCCT.DinParallelKeyDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        parallelKeyWithRoles(inputs: Inputs.OCCT.DinParallelKeyDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTKeys {
        readonly din: OCCTKeysDin;
        readonly ansi: OCCTKeysAnsi;
    }
    declare class OCCTMachiningAnsi {
        private readonly occWorkerManager;
        threadTool(inputs: Inputs.OCCT.AnsiThreadToolDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        thread(inputs: Inputs.OCCT.AnsiThreadCutDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        keywayTool(inputs: Inputs.OCCT.AnsiKeywayToolDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        keyway(inputs: Inputs.OCCT.AnsiKeywayDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        ringGrooveTool(inputs: Inputs.OCCT.AnsiRingGrooveToolDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        ringGroove(inputs: Inputs.OCCT.AnsiRingGrooveDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        knurlTool(inputs: Inputs.OCCT.AnsiKnurlToolDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        knurl(inputs: Inputs.OCCT.AnsiKnurlDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        splinedShaft(inputs: Inputs.OCCT.AnsiSplineDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        splinedHubTool(inputs: Inputs.OCCT.AnsiSplineDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        splinedHub(inputs: Inputs.OCCT.AnsiSplinedHubDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
    }
    declare class OCCTMachiningDin {
        private readonly occWorkerManager;
        keywayTool(inputs: Inputs.OCCT.DinKeywayToolDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        keyway(inputs: Inputs.OCCT.DinKeywayDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        ringGrooveTool(inputs: Inputs.OCCT.DinRingGrooveToolDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        ringGroove(inputs: Inputs.OCCT.DinRingGrooveDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        knurlTool(inputs: Inputs.OCCT.DinKnurlToolDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        knurl(inputs: Inputs.OCCT.DinKnurlDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        splinedShaft(inputs: Inputs.OCCT.DinSplineDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        splinedHubTool(inputs: Inputs.OCCT.DinSplineDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        splinedHub(inputs: Inputs.OCCT.DinSplinedHubDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
    }
    declare class OCCTMachiningIso {
        private readonly occWorkerManager;
        threadTool(inputs: Inputs.OCCT.IsoThreadToolDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        thread(inputs: Inputs.OCCT.IsoThreadCutDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
    }
    declare class OCCTMachining {
        private readonly occWorkerManager;
        readonly iso: OCCTMachiningIso;
        readonly din: OCCTMachiningDin;
        readonly ansi: OCCTMachiningAnsi;
        flatTool(inputs: Inputs.OCCT.FlatToolDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        flat(inputs: Inputs.OCCT.FlatDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
    }
    declare class OCCTPartsMechanical {
        readonly gears: OCCTGears;
        readonly fasteners: OCCTFasteners;
        readonly springs: OCCTSprings;
        readonly bearings: OCCTBearings;
        readonly keys: OCCTKeys;
        readonly retainingRings: OCCTRetainingRings;
        readonly machining: OCCTMachining;
    }
    declare class OCCTRetainingRingsAnsi {
        private readonly occWorkerManager;
        retainingRing(inputs: Inputs.OCCT.AnsiRetainingRingDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        retainingRingWithRoles(inputs: Inputs.OCCT.AnsiRetainingRingDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTRetainingRingsDin {
        private readonly occWorkerManager;
        retainingRing(inputs: Inputs.OCCT.DinRetainingRingDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        retainingRingWithRoles(inputs: Inputs.OCCT.DinRetainingRingDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTRetainingRings {
        readonly din: OCCTRetainingRingsDin;
        readonly ansi: OCCTRetainingRingsAnsi;
    }
    declare class OCCTSprings {
        private readonly occWorkerManager;
        compressionSpring(inputs: Inputs.OCCT.CompressionSpringDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        compressionSpringWithRoles(inputs: Inputs.OCCT.CompressionSpringDto): Promise<Models.OCCT.ShapeWithRoles<Inputs.OCCT.TopoDSShapePointer>>;
        compressionSpringPath(inputs: Inputs.OCCT.CompressionSpringDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
    }
    declare class OCCTParts {
        readonly mechanical: OCCTPartsMechanical;
    }
    declare class OCCTPath {
        private readonly occWorkerManager;
        shapeFromPath(inputs: Inputs.OCCT.ShapeFromPathDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
    }
    declare class OCCTPatterns {
        readonly voronoi: OCCTVoronoi;
    }
    declare class OCCTVoronoi {
        private readonly occWorkerManager;
        cells2d(inputs: Inputs.OCCT.VoronoiCells2dDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        cells2dWithReport(inputs: Inputs.OCCT.VoronoiCells2dDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithVoronoiReport2d<Inputs.OCCT.TopoDSCompoundPointer>>;
        cells3d(inputs: Inputs.OCCT.VoronoiCells3dDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        cells3dWithReport(inputs: Inputs.OCCT.VoronoiCells3dDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithVoronoiReport3d<Inputs.OCCT.TopoDSCompoundPointer>>;
        delaunay2d(inputs: Inputs.OCCT.VoronoiDelaunay2dDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        delaunay2dWithReport(inputs: Inputs.OCCT.VoronoiDelaunay2dDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithVoronoiReport2d<Inputs.OCCT.TopoDSCompoundPointer>>;
        perforate(inputs: Inputs.OCCT.VoronoiPerforateDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        perforateWithReport(inputs: Inputs.OCCT.VoronoiPerforateDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithPerforationReport<Inputs.OCCT.TopoDSFacePointer>>;
        frames3d(inputs: Inputs.OCCT.VoronoiFrames3dDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        frames3dWithReport(inputs: Inputs.OCCT.VoronoiFrames3dDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithVoronoiFramesReport<Inputs.OCCT.TopoDSCompoundPointer>>;
        beams2d(inputs: Inputs.OCCT.VoronoiBeams2dDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        beams2dWithReport(inputs: Inputs.OCCT.VoronoiBeams2dDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.ShapeWithVoronoiBeamsReport2d<Inputs.OCCT.TopoDSCompoundPointer>>;
        beams3d(inputs: Inputs.OCCT.VoronoiBeams3dDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        beams3dWithReport(inputs: Inputs.OCCT.VoronoiBeams3dDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithVoronoiBeamsReport3d<Inputs.OCCT.TopoDSCompoundPointer>>;
        foam(inputs: Inputs.OCCT.VoronoiFoamDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        foamWithReport(inputs: Inputs.OCCT.VoronoiFoamDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithVoronoiFoamReport<Inputs.OCCT.TopoDSSolidPointer>>;
        compSolid(inputs: Inputs.OCCT.VoronoiCompSolidDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSCompSolidPointer>;
        seeds2d(inputs: Inputs.OCCT.VoronoiSeeds2dDto<Inputs.OCCT.TopoDSFacePointer, Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3[]>;
        seeds3d(inputs: Inputs.OCCT.VoronoiSeeds3dDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3[]>;
        affector(inputs: Inputs.OCCT.VoronoiAffectorDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.VoronoiAffector<Inputs.OCCT.TopoDSShapePointer>>;
        field(inputs: Inputs.OCCT.VoronoiFieldDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
    }
    declare class OCCTRecipes {
        private readonly occWorkerManager;
        build(inputs: Inputs.OCCT.BuildRecipeDto): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        buildDocument(inputs: Inputs.OCCT.BuildRecipeDocumentDto): Promise<Inputs.OCCT.TDocStdDocumentPointer>;
        describe(inputs: Inputs.OCCT.DescribeRecipeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Recipe>;
    }
    declare class OCCTSelectEdges {
        private readonly occWorkerManager;
        ofType(inputs: Inputs.OCCT.SelectEdgesOfTypeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        along(inputs: Inputs.OCCT.SelectByDirectionDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        extreme(inputs: Inputs.OCCT.SelectExtremeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        inBox(inputs: Inputs.OCCT.SelectInBoxDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        inSphere(inputs: Inputs.OCCT.SelectInSphereDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        nearest(inputs: Inputs.OCCT.SelectNearestDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        onPlane(inputs: Inputs.OCCT.SelectOnPlaneDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        byLength(inputs: Inputs.OCCT.SelectInRangeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        byRadius(inputs: Inputs.OCCT.SelectInRangeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        ofFaces(inputs: Inputs.OCCT.SelectFromIndexesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        between(inputs: Inputs.OCCT.SelectBetweenDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        tangentChain(inputs: Inputs.OCCT.SelectTangentChainDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        convex(inputs: Inputs.OCCT.SelectConvexityDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        concave(inputs: Inputs.OCCT.SelectConvexityDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        sortAlong(inputs: Inputs.OCCT.SelectSortAlongDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        groupAlong(inputs: Inputs.OCCT.SelectGroupAlongDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[][]>;
    }
    declare class OCCTSelectFaces {
        private readonly occWorkerManager;
        ofType(inputs: Inputs.OCCT.SelectFacesOfTypeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        facing(inputs: Inputs.OCCT.SelectByDirectionDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        extreme(inputs: Inputs.OCCT.SelectExtremeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        inBox(inputs: Inputs.OCCT.SelectInBoxDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        inSphere(inputs: Inputs.OCCT.SelectInSphereDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        nearest(inputs: Inputs.OCCT.SelectNearestDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        onPlane(inputs: Inputs.OCCT.SelectOnPlaneDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        bySize(inputs: Inputs.OCCT.SelectInRangeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        byRadius(inputs: Inputs.OCCT.SelectInRangeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        adjacentTo(inputs: Inputs.OCCT.SelectFromIndexesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        ofEdges(inputs: Inputs.OCCT.SelectFromIndexesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        sortAlong(inputs: Inputs.OCCT.SelectSortAlongDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        groupAlong(inputs: Inputs.OCCT.SelectGroupAlongDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[][]>;
    }
    declare class OCCTSelect {
        readonly faces: OCCTSelectFaces;
        readonly edges: OCCTSelectEdges;
    }
    declare class OCCTShapeFix {
        private readonly occWorkerManager;
        basicShapeRepair(inputs: Inputs.OCCT.BasicShapeRepairDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        fixSmallEdgeOnWire(inputs: Inputs.OCCT.FixSmallEdgesInWireDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        fixEdgeOrientationsAlongWire(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        isValid(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<boolean>;
        validityReport(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ValidityReport>;
        freeBoundaries(inputs: Inputs.OCCT.ShapeWithToleranceDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.FreeBoundaries<Inputs.OCCT.TopoDSCompoundPointer>>;
        fixShell(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShellPointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        fixSolid(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        orientClosedSolid(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSSolidPointer>): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        sewWithReport(inputs: Inputs.OCCT.SewWithReportDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.SewReport<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTCompound {
        private readonly occWorkerManager;
        makeCompound(inputs: Inputs.OCCT.CompoundShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        getShapesOfCompound(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSCompoundPointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
    }
    declare class OCCTEdge {
        private readonly occWorkerManager;
        rebuildEdgeDegree(inputs: Inputs.OCCT.RebuildCurveDegreeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        moveEdgeSeamByParameter(inputs: Inputs.OCCT.CurveSeamByParameterDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        moveEdgeSeamByLength(inputs: Inputs.OCCT.CurveSeamByLengthDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        debugInfo(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Models.OCCT.EdgeDebugInfo>;
        fromBaseLine(inputs: Inputs.OCCT.LineBaseDto): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        fromBaseLines(inputs: Inputs.OCCT.LinesBaseDto): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        fromBaseSegment(inputs: Inputs.OCCT.SegmentBaseDto): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        fromBaseSegments(inputs: Inputs.OCCT.SegmentsBaseDto): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        fromPoints(inputs: Inputs.OCCT.PointsDto): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        fromBasePolyline(inputs: Inputs.OCCT.PolylineBaseDto): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        fromBaseTriangle(inputs: Inputs.OCCT.TriangleBaseDto): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        fromBaseMesh(inputs: Inputs.OCCT.MeshBaseDto): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        line(inputs: Inputs.OCCT.LineDto): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        arcThroughThreePoints(inputs: Inputs.OCCT.ArcEdgeThreePointsDto): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        arcThroughTwoPointsAndTangent(inputs: Inputs.OCCT.ArcEdgeTwoPointsTangentDto): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        arcFromCircleAndTwoPoints(inputs: Inputs.OCCT.ArcEdgeCircleTwoPointsDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        arcFromCircleAndTwoAngles(inputs: Inputs.OCCT.ArcEdgeCircleTwoAnglesDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        arcFromCirclePointAndAngle(inputs: Inputs.OCCT.ArcEdgeCirclePointAngleDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        createCircleEdge(inputs: Inputs.OCCT.CircleDto): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        createEllipseEdge(inputs: Inputs.OCCT.EllipseDto): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        removeInternalEdges(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        makeEdgeFromGeom2dCurveAndSurface(inputs: Inputs.OCCT.CurveAndSurfaceDto<Inputs.OCCT.Geom2dCurvePointer, Inputs.OCCT.GeomSurfacePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        getEdge(inputs: Inputs.OCCT.EdgeIndexDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        getEdges(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        getEdgesAlongWire(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        getCircularEdgesAlongWire(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        getLinearEdgesAlongWire(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        getCornerPointsOfEdgesForShape(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3[]>;
        getEdgeLength(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<number>;
        getEdgeLengthsOfShape(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<number[]>;
        getEdgesLengths(inputs: Inputs.OCCT.ShapesDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<number[]>;
        getEdgeCenterOfMass(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3>;
        getEdgesCentersOfMass(inputs: Inputs.OCCT.ShapesDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3[]>;
        getCircularEdgeCenterPoint(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3>;
        getCircularEdgeRadius(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<number>;
        getCircularEdgePlaneDirection(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Vector3>;
        pointOnEdgeAtParam(inputs: Inputs.OCCT.DataOnGeometryAtParamDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3>;
        pointsOnEdgesAtParam(inputs: Inputs.OCCT.DataOnGeometryesAtParamDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3[]>;
        edgesToPoints(inputs: Inputs.OCCT.EdgesToPointsDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3[][]>;
        reversedEdge(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        tangentOnEdgeAtParam(inputs: Inputs.OCCT.DataOnGeometryAtParamDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Vector3>;
        tangentsOnEdgesAtParam(inputs: Inputs.OCCT.DataOnGeometryesAtParamDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3[]>;
        pointOnEdgeAtLength(inputs: Inputs.OCCT.DataOnGeometryAtLengthDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3>;
        pointsOnEdgesAtLength(inputs: Inputs.OCCT.DataOnGeometryesAtLengthDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3[]>;
        tangentOnEdgeAtLength(inputs: Inputs.OCCT.DataOnGeometryAtLengthDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Vector3>;
        tangentsOnEdgesAtLength(inputs: Inputs.OCCT.DataOnGeometryesAtLengthDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Vector3[]>;
        frameOnEdgeAtParam(inputs: Inputs.OCCT.FrameOnCurveAtParamDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Frame>;
        frameOnEdgeAtLength(inputs: Inputs.OCCT.FrameOnCurveAtLengthDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Frame>;
        framesOnEdgeAtParams(inputs: Inputs.OCCT.FramesOnCurveAtParamsDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Frame[]>;
        framesOnEdgeAtLengths(inputs: Inputs.OCCT.FramesOnCurveAtLengthsDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Frame[]>;
        startPointOnEdge(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3>;
        startPointsOnEdges(inputs: Inputs.OCCT.ShapesDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3[]>;
        endPointOnEdge(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3>;
        endPointsOnEdges(inputs: Inputs.OCCT.ShapesDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3[]>;
        divideEdgeByParamsToPoints(inputs: Inputs.OCCT.DivideDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3[]>;
        divideEdgesByParamsToPoints(inputs: Inputs.OCCT.DivideShapesDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3[][]>;
        divideEdgeByEqualDistanceToPoints(inputs: Inputs.OCCT.DivideDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3[]>;
        divideEdgesByEqualDistanceToPoints(inputs: Inputs.OCCT.DivideShapesDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.Base.Point3[][]>;
        splitEdgeAtParams(inputs: Inputs.OCCT.DataOnGeometryAtParamsDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        splitEdgeAtLengths(inputs: Inputs.OCCT.DataOnGeometryAtLengthsDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        extendEdge(inputs: Inputs.OCCT.ExtendEdgeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        blendBetweenEdges(inputs: Inputs.OCCT.BlendBetweenEdgesDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer>;
        constraintTanLinesFromTwoPtsToCircle(inputs: Inputs.OCCT.ConstraintTanLinesFromTwoPtsToCircleDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        constraintTanLinesFromPtToCircle(inputs: Inputs.OCCT.ConstraintTanLinesFromPtToCircleDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        constraintTanLinesOnTwoCircles(inputs: Inputs.OCCT.ConstraintTanLinesOnTwoCirclesDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        constraintTanCirclesOnTwoCircles(inputs: Inputs.OCCT.ConstraintTanCirclesOnTwoCirclesDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        constraintTanCirclesOnCircleAndPnt(inputs: Inputs.OCCT.ConstraintTanCirclesOnCircleAndPntDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        circlesTangentToThree(inputs: Inputs.OCCT.CirclesTangentToThreeDto<Inputs.OCCT.TopoDSEdgePointer | Inputs.OCCT.TopoDSVertexPointer>): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        circlesTangentToTwoWithRadius(inputs: Inputs.OCCT.CirclesTangentToTwoWithRadiusDto<Inputs.OCCT.TopoDSEdgePointer | Inputs.OCCT.TopoDSVertexPointer>): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        circlesTangentToTwoCenteredOn(inputs: Inputs.OCCT.CirclesTangentToTwoCenteredOnDto<Inputs.OCCT.TopoDSEdgePointer | Inputs.OCCT.TopoDSVertexPointer>): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        linesTangentToTwo(inputs: Inputs.OCCT.LinesTangentToTwoDto<Inputs.OCCT.TopoDSEdgePointer | Inputs.OCCT.TopoDSVertexPointer>): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        linesTangentAtAngle(inputs: Inputs.OCCT.LinesTangentAtAngleDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        isEdgeLinear(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<boolean>;
        isEdgeCircular(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<boolean>;
    }
    declare class OCCTFace {
        private readonly occWorkerManager;
        rebuildFaceDegree(inputs: Inputs.OCCT.RebuildFaceDegreeDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        flipFaceUV(inputs: Inputs.OCCT.FlipFaceUVDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        normalizeFaceParametrization(inputs: Inputs.OCCT.NormalizeFaceParametrizationDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        debugInfo(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Models.OCCT.FaceDebugInfo>;
        fromBaseTriangle(inputs: Inputs.OCCT.TriangleBaseDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        fromBaseMesh(inputs: Inputs.OCCT.MeshBaseDto): Promise<Inputs.OCCT.TopoDSFacePointer[]>;
        createFacesFromWiresOnFace(inputs: Inputs.OCCT.FacesFromWiresOnFaceDto<Inputs.OCCT.TopoDSWirePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer[]>;
        createFaceFromWireOnFace(inputs: Inputs.OCCT.FaceFromWireOnFaceDto<Inputs.OCCT.TopoDSWirePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createFaceFromWire(inputs: Inputs.OCCT.FaceFromWireDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createFaceFromWires(inputs: Inputs.OCCT.FaceFromWiresDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createFaceFromWiresOnFace(inputs: Inputs.OCCT.FaceFromWiresOnFaceDto<Inputs.OCCT.TopoDSWirePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createFaceBoundedByWiresOnFace(inputs: Inputs.OCCT.FaceBoundedByWiresOnFaceDto<Inputs.OCCT.TopoDSWirePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createFacesFromWires(inputs: Inputs.OCCT.FacesFromWiresDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSFacePointer[]>;
        createFaceFromMultipleCircleTanWires(inputs: Inputs.OCCT.FaceFromMultipleCircleTanWiresDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        createFaceFromMultipleCircleTanWireCollections(inputs: Inputs.OCCT.FaceFromMultipleCircleTanWireCollectionsDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        faceFromSurface(inputs: Inputs.OCCT.ShapeWithToleranceDto<Inputs.OCCT.GeomSurfacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        faceFromSurfaceAndWire(inputs: Inputs.OCCT.FaceFromSurfaceAndWireDto<Inputs.OCCT.GeomSurfacePointer, Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        fromPointGrid(inputs: Inputs.OCCT.FaceFromPointGridDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        ruledBetween(inputs: Inputs.OCCT.TwoShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        boundaryPatch(inputs: Inputs.OCCT.BoundaryPatchDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        fillPatch(inputs: Inputs.OCCT.FillPatchDto<Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        unroll(inputs: Inputs.OCCT.UnrollFaceDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createPolygonFace(inputs: Inputs.OCCT.PolygonDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createCircleFace(inputs: Inputs.OCCT.CircleDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        hexagonsInGrid(inputs: Inputs.OCCT.HexagonsInGridDto): Promise<Inputs.OCCT.TopoDSFacePointer[]>;
        createEllipseFace(inputs: Inputs.OCCT.EllipseDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createSquareFace(inputs: Inputs.OCCT.SquareDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createRectangleFace(inputs: Inputs.OCCT.RectangleDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createLPolygonFace(inputs: Inputs.OCCT.LPolygonDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createStarFace(inputs: Inputs.OCCT.StarDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createChristmasTreeFace(inputs: Inputs.OCCT.ChristmasTreeDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createParallelogramFace(inputs: Inputs.OCCT.ParallelogramDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createHeartFace(inputs: Inputs.OCCT.Heart2DDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createNGonFace(inputs: Inputs.OCCT.NGonWireDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createIBeamProfileFace(inputs: Inputs.OCCT.IBeamProfileDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createHBeamProfileFace(inputs: Inputs.OCCT.HBeamProfileDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createTBeamProfileFace(inputs: Inputs.OCCT.TBeamProfileDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        createUBeamProfileFace(inputs: Inputs.OCCT.UBeamProfileDto): Promise<Inputs.OCCT.TopoDSFacePointer>;
        getFace(inputs: Inputs.OCCT.ShapeIndexDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        getFaces(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSFacePointer[]>;
        reversedFace(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer>;
        subdivideToPoints(inputs: Inputs.OCCT.FaceSubdivisionDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Point3[]>;
        subdivideToWires(inputs: Inputs.OCCT.FaceSubdivisionToWiresDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        subdivideToRectangleWires(inputs: Inputs.OCCT.FaceSubdivideToRectangleWiresDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        subdivideToRectangleHoles(inputs: Inputs.OCCT.FaceSubdivideToRectangleHolesDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer[]>;
        subdivideToHexagonWires(inputs: Inputs.OCCT.FaceSubdivideToHexagonWiresDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        subdivideToHexagonHoles(inputs: Inputs.OCCT.FaceSubdivideToHexagonHolesDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSFacePointer[]>;
        subdivideToPointsControlled(inputs: Inputs.OCCT.FaceSubdivisionControlledDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Point3[]>;
        subdivideToNormals(inputs: Inputs.OCCT.FaceSubdivisionDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Vector3[]>;
        subdivideToUV(inputs: Inputs.OCCT.FaceSubdivisionDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Point2[]>;
        pointOnUV(inputs: Inputs.OCCT.DataOnUVDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Point3>;
        normalOnUV(inputs: Inputs.OCCT.DataOnUVDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Vector3>;
        pointsOnUVs(inputs: Inputs.OCCT.DataOnUVsDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Point3[]>;
        normalsOnUVs(inputs: Inputs.OCCT.DataOnUVsDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Vector3[]>;
        frameOnUV(inputs: Inputs.OCCT.DataOnUVDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Frame>;
        framesOnUVs(inputs: Inputs.OCCT.DataOnUVsDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Frame[]>;
        subdivideToFrames(inputs: Inputs.OCCT.FaceSubdivisionDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Frame[]>;
        frameNearestPoint(inputs: Inputs.OCCT.FrameNearestPointDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Frame>;
        framesNearestPoints(inputs: Inputs.OCCT.FramesNearestPointsDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Frame[]>;
        subdivideToPointsOnParam(inputs: Inputs.OCCT.FaceLinearSubdivisionDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Point3[]>;
        wireAlongParam(inputs: Inputs.OCCT.WireAlongParamDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        wiresAlongParams(inputs: Inputs.OCCT.WiresAlongParamsDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        isoCurves(inputs: Inputs.OCCT.WiresAlongParamsDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSEdgePointer[]>;
        getUMinBound(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSFacePointer>): Promise<number>;
        getUMaxBound(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSFacePointer>): Promise<number>;
        getVMinBound(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSFacePointer>): Promise<number>;
        getVMaxBound(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSFacePointer>): Promise<number>;
        getFaceArea(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSFacePointer>): Promise<number>;
        getFacesAreas(inputs: Inputs.OCCT.ShapesDto<Inputs.OCCT.TopoDSFacePointer>): Promise<number[]>;
        getFaceCenterOfMass(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Point3>;
        getFacesCentersOfMass(inputs: Inputs.OCCT.ShapesDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Point3[]>;
        filterFacePoints(inputs: Inputs.OCCT.FilterFacePointsDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Point3[]>;
        filterFacesPoints(inputs: Inputs.OCCT.FilterFacesPointsDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.Base.Point3[] | Inputs.Base.Point3[][]>;
    }
    declare class OCCTShape {
        private readonly occWorkerManager;
        purgeInternalEdges(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        unifySameDomain(inputs: Inputs.OCCT.UnifySameDomainDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        unifySameDomainWithHistory(inputs: Inputs.OCCT.UnifySameDomainDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistory<Inputs.OCCT.TopoDSShapePointer>>;
        isClosed(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<boolean>;
        isConvex(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<boolean>;
        isChecked(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<boolean>;
        isFree(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<boolean>;
        isInfinite(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<boolean>;
        isModified(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<boolean>;
        isLocked(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<boolean>;
        isNull(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<boolean>;
        isEqual(inputs: Inputs.OCCT.CompareShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<boolean>;
        isNotEqual(inputs: Inputs.OCCT.CompareShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<boolean>;
        isPartner(inputs: Inputs.OCCT.CompareShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<boolean>;
        isSame(inputs: Inputs.OCCT.CompareShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<boolean>;
        getOrientation(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.topAbsOrientationEnum>;
        getShapeType(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.shapeTypeEnum>;
    }
    declare class OCCTShapes {
        readonly vertex: OCCTVertex;
        readonly edge: OCCTEdge;
        readonly wire: OCCTWire;
        readonly face: OCCTFace;
        readonly shell: OCCTShell;
        readonly solid: OCCTSolid;
        readonly compound: OCCTCompound;
        readonly shape: OCCTShape;
    }
    declare class OCCTShell {
        private readonly occWorkerManager;
        debugInfo(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShellPointer>): Promise<Models.OCCT.ShellDebugInfo>;
        sewFaces(inputs: Inputs.OCCT.SewDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSShellPointer>;
        sewFacesWithHistory(inputs: Inputs.OCCT.SewDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        getShellSurfaceArea(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShellPointer>): Promise<number>;
    }
    declare class OCCTSolid {
        private readonly occWorkerManager;
        debugInfo(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSSolidPointer>): Promise<Models.OCCT.SolidDebugInfo>;
        fromClosedShell(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShellPointer>): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        fromFaces(inputs: Inputs.OCCT.SewDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        fromFacesWithHistory(inputs: Inputs.OCCT.SewDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Models.OCCT.ShapeWithHistories<Inputs.OCCT.TopoDSShapePointer>>;
        createBox(inputs: Inputs.OCCT.BoxDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createCube(inputs: Inputs.OCCT.CubeDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createBoxFromCorner(inputs: Inputs.OCCT.BoxFromCornerDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createCylinder(inputs: Inputs.OCCT.CylinderDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createCylindersOnLines(inputs: Inputs.OCCT.CylindersOnLinesDto): Promise<Inputs.OCCT.TopoDSSolidPointer[]>;
        createSphere(inputs: Inputs.OCCT.SphereDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createCone(inputs: Inputs.OCCT.ConeDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createTorus(inputs: Inputs.OCCT.TorusDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createStarSolid(inputs: Inputs.OCCT.StarSolidDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createNGonSolid(inputs: Inputs.OCCT.NGonSolidDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createParallelogramSolid(inputs: Inputs.OCCT.ParallelogramSolidDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createHeartSolid(inputs: Inputs.OCCT.HeartSolidDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createChristmasTreeSolid(inputs: Inputs.OCCT.ChristmasTreeSolidDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createLPolygonSolid(inputs: Inputs.OCCT.LPolygonSolidDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createIBeamProfileSolid(inputs: Inputs.OCCT.IBeamProfileSolidDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createHBeamProfileSolid(inputs: Inputs.OCCT.HBeamProfileSolidDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createTBeamProfileSolid(inputs: Inputs.OCCT.TBeamProfileSolidDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        createUBeamProfileSolid(inputs: Inputs.OCCT.UBeamProfileSolidDto): Promise<Inputs.OCCT.TopoDSSolidPointer>;
        getSolidSurfaceArea(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSSolidPointer>): Promise<number>;
        getSolidVolume(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSSolidPointer>): Promise<number>;
        getSolidsVolumes(inputs: Inputs.OCCT.ShapesDto<Inputs.OCCT.TopoDSSolidPointer>): Promise<number[]>;
        getSolidCenterOfMass(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSSolidPointer>): Promise<Inputs.Base.Point3>;
        getSolidsCentersOfMass(inputs: Inputs.OCCT.ShapesDto<Inputs.OCCT.TopoDSSolidPointer>): Promise<Inputs.Base.Point3[]>;
        getSolids(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSSolidPointer[]>;
        filterSolidPoints(inputs: Inputs.OCCT.FilterSolidPointsDto<Inputs.OCCT.TopoDSSolidPointer>): Promise<Inputs.Base.Point3[]>;
    }
    declare class OCCTVertex {
        private readonly occWorkerManager;
        vertexFromXYZ(inputs: Inputs.OCCT.XYZDto): Promise<Inputs.OCCT.TopoDSVertexPointer>;
        vertexFromPoint(inputs: Inputs.OCCT.PointDto): Promise<Inputs.OCCT.TopoDSVertexPointer>;
        verticesFromPoints(inputs: Inputs.OCCT.PointsDto): Promise<Inputs.OCCT.TopoDSVertexPointer[]>;
        verticesCompoundFromPoints(inputs: Inputs.OCCT.PointsDto): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        getVertices(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSVertexPointer[]>;
        getVerticesAsPoints(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3[]>;
        verticesToPoints(inputs: Inputs.OCCT.ShapesDto<Inputs.OCCT.TopoDSVertexPointer>): Promise<Inputs.Base.Point3[]>;
        vertexToPoint(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSVertexPointer>): Promise<Inputs.Base.Point3>;
        projectPoints(inputs: Inputs.OCCT.ProjectPointsOnShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3[]>;
    }
    declare class OCCTWire {
        private readonly occWorkerManager;
        rebuildWireDegree(inputs: Inputs.OCCT.RebuildCurveDegreeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        moveWireSeamByParameter(inputs: Inputs.OCCT.CurveSeamByParameterDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        moveWireSeamByLength(inputs: Inputs.OCCT.CurveSeamByLengthDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        debugInfo(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Models.OCCT.WireDebugInfo>;
        fromBaseLine(inputs: Inputs.OCCT.LineBaseDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        fromBaseLines(inputs: Inputs.OCCT.LinesBaseDto): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        fromBaseSegment(inputs: Inputs.OCCT.SegmentBaseDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        fromBaseSegments(inputs: Inputs.OCCT.SegmentsBaseDto): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        fromPoints(inputs: Inputs.OCCT.PointsDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        fromBasePolyline(inputs: Inputs.OCCT.PolylineBaseDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        fromBaseTriangle(inputs: Inputs.OCCT.TriangleBaseDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        fromBaseMesh(inputs: Inputs.OCCT.MeshBaseDto): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        createPolygonWire(inputs: Inputs.OCCT.PolygonDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createPolygons(inputs: Inputs.OCCT.PolygonsDto): Promise<Inputs.OCCT.TopoDSWirePointer[] | Inputs.OCCT.TopoDSCompoundPointer>;
        createLineWire(inputs: Inputs.OCCT.LineDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createLineWireWithExtensions(inputs: Inputs.OCCT.LineWithExtensionsDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createLines(inputs: Inputs.OCCT.LinesDto): Promise<Inputs.OCCT.TopoDSWirePointer[] | Inputs.OCCT.TopoDSCompoundPointer>;
        splitOnPoints(inputs: Inputs.OCCT.SplitWireOnPointsDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        splitWireAtParams(inputs: Inputs.OCCT.DataOnGeometryAtParamsDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        splitWireAtLengths(inputs: Inputs.OCCT.DataOnGeometryAtLengthsDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        offsetOpen(inputs: Inputs.OCCT.OffsetOpenDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        wiresToPoints(inputs: Inputs.OCCT.WiresToPointsDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.Base.Point3[][]>;
        createPolylineWire(inputs: Inputs.OCCT.PolylineDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createZigZagBetweenTwoWires(inputs: Inputs.OCCT.ZigZagBetweenTwoWiresDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createWiresBetweenStartEndPointsOfWiresAndEdges(inputs: Inputs.OCCT.WiresBetweenStartEndPointsOfWiresAndEdgesDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        createWiresBetweenSubdividedPointsOfWiresAndEdges(inputs: Inputs.OCCT.WiresBetweenSubdividedPointsOfWiresAndEdgesDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        createWireFromTwoCirclesTan(inputs: Inputs.OCCT.WireFromTwoCirclesTanDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createPolylines(inputs: Inputs.OCCT.PolylinesDto): Promise<Inputs.OCCT.TopoDSWirePointer[] | Inputs.OCCT.TopoDSCompoundPointer>;
        createBezier(inputs: Inputs.OCCT.BezierDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createBezierWeights(inputs: Inputs.OCCT.BezierWeightsDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createBezierWires(inputs: Inputs.OCCT.BezierWiresDto): Promise<Inputs.OCCT.TopoDSWirePointer[] | Inputs.OCCT.TopoDSCompoundPointer>;
        interpolatePoints(inputs: Inputs.OCCT.InterpolationDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        interpolatePointsSymmetric(inputs: Inputs.OCCT.InterpolateSymmetricDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        interpolateWires(inputs: Inputs.OCCT.InterpolateWiresDto): Promise<Inputs.OCCT.TopoDSWirePointer[] | Inputs.OCCT.TopoDSCompoundPointer>;
        createBSpline(inputs: Inputs.OCCT.BSplineDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createBSplines(inputs: Inputs.OCCT.BSplinesDto): Promise<Inputs.OCCT.TopoDSWirePointer[] | Inputs.OCCT.TopoDSCompoundPointer>;
        combineEdgesAndWiresIntoAWire(inputs: Inputs.OCCT.ShapesDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createWireFromEdge(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        addEdgesAndWiresToWire(inputs: Inputs.OCCT.ShapeShapesDto<Inputs.OCCT.TopoDSWirePointer, Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        divideWireByParamsToPoints(inputs: Inputs.OCCT.DivideDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Point3[]>;
        divideWiresByParamsToPoints(inputs: Inputs.OCCT.DivideShapesDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Point3[][]>;
        divideWireByEqualDistanceToPoints(inputs: Inputs.OCCT.DivideDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Point3[]>;
        divideWiresByEqualDistanceToPoints(inputs: Inputs.OCCT.DivideShapesDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Point3[][]>;
        pointOnWireAtParam(inputs: Inputs.OCCT.DataOnGeometryAtParamDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Point3>;
        pointOnWireAtLength(inputs: Inputs.OCCT.DataOnGeometryAtLengthDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Point3>;
        pointsOnWireAtLengths(inputs: Inputs.OCCT.DataOnGeometryAtLengthsDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Point3[]>;
        pointsOnWireAtEqualLength(inputs: Inputs.OCCT.PointsOnWireAtEqualLengthDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Point3[]>;
        pointsOnWireAtPatternOfLengths(inputs: Inputs.OCCT.PointsOnWireAtPatternOfLengthsDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Point3[]>;
        tangentOnWireAtParam(inputs: Inputs.OCCT.DataOnGeometryAtParamDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Vector3>;
        tangentOnWireAtLength(inputs: Inputs.OCCT.DataOnGeometryAtLengthDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Vector3>;
        derivativesOnWireAtLength(inputs: Inputs.OCCT.DataOnGeometryAtLengthDto<Inputs.OCCT.TopoDSWirePointer>): Promise<[
            Inputs.Base.Vector3,
            Inputs.Base.Vector3,
            Inputs.Base.Vector3
        ]>;
        derivativesOnWireAtParam(inputs: Inputs.OCCT.DataOnGeometryAtParamDto<Inputs.OCCT.TopoDSWirePointer>): Promise<[
            Inputs.Base.Vector3,
            Inputs.Base.Vector3,
            Inputs.Base.Vector3
        ]>;
        frameOnWireAtParam(inputs: Inputs.OCCT.FrameOnCurveAtParamDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Frame>;
        frameOnWireAtLength(inputs: Inputs.OCCT.FrameOnCurveAtLengthDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Frame>;
        framesOnWireAtParams(inputs: Inputs.OCCT.FramesOnCurveAtParamsDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Frame[]>;
        framesOnWireAtLengths(inputs: Inputs.OCCT.FramesOnCurveAtLengthsDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Frame[]>;
        framesAlongWire(inputs: Inputs.OCCT.FramesAlongWireDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Frame[]>;
        startPointOnWire(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Point3>;
        midPointOnWire(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Point3>;
        endPointOnWire(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Point3>;
        createCircleWire(inputs: Inputs.OCCT.CircleDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        hexagonsInGrid(inputs: Inputs.OCCT.HexagonsInGridDto): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        createSquareWire(inputs: Inputs.OCCT.SquareDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createStarWire(inputs: Inputs.OCCT.StarDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createChristmasTreeWire(inputs: Inputs.OCCT.ChristmasTreeDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createNGonWire(inputs: Inputs.OCCT.NGonWireDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createParallelogramWire(inputs: Inputs.OCCT.ParallelogramDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createHeartWire(inputs: Inputs.OCCT.Heart2DDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createRectangleWire(inputs: Inputs.OCCT.RectangleDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createLPolygonWire(inputs: Inputs.OCCT.LPolygonDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createIBeamProfileWire(inputs: Inputs.OCCT.IBeamProfileDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createHBeamProfileWire(inputs: Inputs.OCCT.HBeamProfileDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createTBeamProfileWire(inputs: Inputs.OCCT.TBeamProfileDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createUBeamProfileWire(inputs: Inputs.OCCT.UBeamProfileDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createEllipseWire(inputs: Inputs.OCCT.EllipseDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createHelixWire(inputs: Inputs.OCCT.HelixWireDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createHelixWireByTurns(inputs: Inputs.OCCT.HelixWireByTurnsDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createTaperedHelixWire(inputs: Inputs.OCCT.TaperedHelixWireDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        createFlatSpiralWire(inputs: Inputs.OCCT.FlatSpiralWireDto): Promise<Inputs.OCCT.TopoDSWirePointer>;
        textWires(inputs: Inputs.OCCT.TextWiresDto): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        textWiresWithData(inputs: Inputs.OCCT.TextWiresDto): Promise<Models.OCCT.TextWiresDataDto<Inputs.OCCT.TopoDSCompoundPointer>>;
        getWire(inputs: Inputs.OCCT.ShapeIndexDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        getWires(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        getWireCenterOfMass(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Point3>;
        getWiresCentersOfMass(inputs: Inputs.OCCT.ShapesDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.Base.Point3[]>;
        reversedWire(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        reversedWireFromReversedEdges(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        isWireClosed(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<boolean>;
        getWireLength(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<number>;
        getWiresLengths(inputs: Inputs.OCCT.ShapesDto<Inputs.OCCT.TopoDSWirePointer>): Promise<number[]>;
        placeWireOnFace(inputs: Inputs.OCCT.WireOnFaceDto<Inputs.OCCT.TopoDSWirePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        placeWiresOnFace(inputs: Inputs.OCCT.WiresOnFaceDto<Inputs.OCCT.TopoDSWirePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        wrapWiresOnFace(inputs: Inputs.OCCT.WrapWiresOnFaceDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSFacePointer>): Promise<Inputs.OCCT.TopoDSWirePointer[]>;
        closeOpenWire(inputs: Inputs.OCCT.ShapeDto<Inputs.OCCT.TopoDSWirePointer>): Promise<Inputs.OCCT.TopoDSWirePointer>;
        project(inputs: Inputs.OCCT.ProjectWireDto<Inputs.OCCT.TopoDSWirePointer, Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        projectWires(inputs: Inputs.OCCT.ProjectWiresDto<Inputs.OCCT.TopoDSWirePointer, Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer[]>;
        projectNormal(inputs: Inputs.OCCT.ProjectNormalDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        projectConical(inputs: Inputs.OCCT.ProjectConicalDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer, Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
    }
    declare class OCCTSketchCommands {
        private readonly occWorkerManager;
        line(inputs: Inputs.OCCT.SketchLineDto): Promise<Models.OCCT.SketchCommand>;
        hLine(inputs: Inputs.OCCT.SketchHLineDto): Promise<Models.OCCT.SketchCommand>;
        vLine(inputs: Inputs.OCCT.SketchVLineDto): Promise<Models.OCCT.SketchCommand>;
        polarLine(inputs: Inputs.OCCT.SketchPolarLineDto): Promise<Models.OCCT.SketchCommand>;
        tangentLine(inputs: Inputs.OCCT.SketchTangentLineDto): Promise<Models.OCCT.SketchCommand>;
        threePointArc(inputs: Inputs.OCCT.SketchThreePointArcDto): Promise<Models.OCCT.SketchCommand>;
        tangentArc(inputs: Inputs.OCCT.SketchTangentArcDto): Promise<Models.OCCT.SketchCommand>;
        sagittaArc(inputs: Inputs.OCCT.SketchSagittaArcDto): Promise<Models.OCCT.SketchCommand>;
        bulgeArc(inputs: Inputs.OCCT.SketchBulgeArcDto): Promise<Models.OCCT.SketchCommand>;
        quadratic(inputs: Inputs.OCCT.SketchQuadraticDto): Promise<Models.OCCT.SketchCommand>;
        cubic(inputs: Inputs.OCCT.SketchCubicDto): Promise<Models.OCCT.SketchCommand>;
        close(inputs: Inputs.OCCT.SketchCloseDto): Promise<Models.OCCT.SketchCommand>;
        filletCorner(inputs: Inputs.OCCT.SketchFilletCornerDto): Promise<Models.OCCT.SketchCommand>;
        chamferCorner(inputs: Inputs.OCCT.SketchChamferCornerDto): Promise<Models.OCCT.SketchCommand>;
    }
    declare class OCCTSketch {
        private readonly occWorkerManager;
        readonly commands: OCCTSketchCommands;
        pen(inputs: Inputs.OCCT.SketchPenDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        penWithSegments(inputs: Inputs.OCCT.SketchPenDto): Promise<Models.OCCT.SketchWithSegments<Inputs.OCCT.TopoDSShapePointer>>;
        stroke(inputs: Inputs.OCCT.SketchStrokeDto<Inputs.OCCT.TopoDSWirePointer | Inputs.OCCT.TopoDSEdgePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        hull(inputs: Inputs.OCCT.SketchHullDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
    }
    declare class OCCTSVG {
        private readonly occWorkerManager;
        loadSVG(inputs: Inputs.OCCT.LoadSVGDto): Promise<Inputs.OCCT.TopoDSCompoundPointer>;
        loadSVGStructured(inputs: Inputs.OCCT.LoadSVGDto): Promise<Inputs.OCCT.SVGResult<Inputs.OCCT.TopoDSShapePointer>>;
    }
    declare class OCCTTransforms {
        private readonly occWorkerManager;
        transform(inputs: Inputs.OCCT.TransformDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        rotate(inputs: Inputs.OCCT.RotateDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        rotateAroundCenter(inputs: Inputs.OCCT.RotateAroundCenterDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        align(inputs: Inputs.OCCT.AlignDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        alignNormAndAxis(inputs: Inputs.OCCT.AlignNormAndAxisDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        alignAndTranslate(inputs: Inputs.OCCT.AlignAndTranslateDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        orient(inputs: Inputs.OCCT.OrientDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        placeOnFrames(inputs: Inputs.OCCT.PlaceOnFramesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        placeByMatrices(inputs: Inputs.OCCT.PlaceByMatricesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        translate(inputs: Inputs.OCCT.TranslateDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        scale(inputs: Inputs.OCCT.ScaleDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        scale3d(inputs: Inputs.OCCT.Scale3DDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        mirror(inputs: Inputs.OCCT.MirrorDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        mirrorAlongNormal(inputs: Inputs.OCCT.MirrorAlongNormalDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        transformShapes(inputs: Inputs.OCCT.TransformShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        rotateShapes(inputs: Inputs.OCCT.RotateShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        rotateAroundCenterShapes(inputs: Inputs.OCCT.RotateAroundCenterShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        alignShapes(inputs: Inputs.OCCT.AlignShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        alignAndTranslateShapes(inputs: Inputs.OCCT.AlignAndTranslateShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        translateShapes(inputs: Inputs.OCCT.TranslateShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        scaleShapes(inputs: Inputs.OCCT.ScaleShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        scale3dShapes(inputs: Inputs.OCCT.Scale3DShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        mirrorShapes(inputs: Inputs.OCCT.MirrorShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        mirrorAlongNormalShapes(inputs: Inputs.OCCT.MirrorAlongNormalShapesDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        scaleFromCenter(inputs: Inputs.OCCT.ScaleFromCenterDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        mirrorAboutPoint(inputs: Inputs.OCCT.MirrorAboutPointDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        rotateByQuaternion(inputs: Inputs.OCCT.RotateByQuaternionDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        transformByMatrix(inputs: Inputs.OCCT.TransformByMatrixDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer>;
        transformShapesByMatrix(inputs: Inputs.OCCT.TransformShapesByMatrixDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        getShapeTransform(inputs: Inputs.OCCT.ShapeTransformQueryDto<Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.OCCT.ShapeTransformInfo>;
        identityTransform(): Promise<Inputs.Base.TransformMatrix>;
        composeTransform(inputs: Inputs.OCCT.ComposeTransformDto): Promise<Inputs.Base.TransformMatrix>;
        multiplyTransforms(inputs: Inputs.OCCT.MultiplyTransformsDto): Promise<Inputs.Base.TransformMatrix>;
        invertTransform(inputs: Inputs.OCCT.InvertTransformDto): Promise<Inputs.Base.TransformMatrix>;
        translationToMatrix(inputs: Inputs.OCCT.TranslationToMatrixDto): Promise<Inputs.Base.TransformMatrix>;
        rotationAxisAngleToMatrix(inputs: Inputs.OCCT.RotationAxisAngleToMatrixDto): Promise<Inputs.Base.TransformMatrix>;
        scaleUniformToMatrix(inputs: Inputs.OCCT.ScaleUniformToMatrixDto): Promise<Inputs.Base.TransformMatrix>;
        mirrorPointToMatrix(inputs: Inputs.OCCT.MirrorPointToMatrixDto): Promise<Inputs.Base.TransformMatrix>;
        mirrorAxisToMatrix(inputs: Inputs.OCCT.MirrorAxisToMatrixDto): Promise<Inputs.Base.TransformMatrix>;
        mirrorPlaneToMatrix(inputs: Inputs.OCCT.MirrorPlaneToMatrixDto): Promise<Inputs.Base.TransformMatrix>;
        quaternionToMatrix(inputs: Inputs.OCCT.QuaternionToMatrixDto): Promise<Inputs.Base.TransformMatrix>;
    }
    declare function textureOf(resolved: Resolved.Draw.GenericTextureDto): THREEJS.Texture;
    type DrawnEntity = Inputs.Draw.DrawnAny<THREEJS.Group>;
    declare class Draw extends DrawCore {
        readonly drawHelper: DrawHelper;
        readonly context: Context;
        readonly tag: Tag;
        private defaultBasicOptions;
        private defaultPolylineOptions;
        private defaultFrameOptions;
        drawAnyAsync<E extends Inputs.Draw.Entity>(inputs: Inputs.Draw.DrawAny<THREEJS.Group, E>): Promise<Inputs.Draw.Drawn<E, THREEJS.Group>>;
        private cachedSyncHandlers;
        private syncHandlers;
        private cachedAsyncHandlers;
        private asyncHandlers;
        protected drawResolvedAsync(inputs: Inputs.Draw.DrawAny<THREEJS.Group>): Promise<DrawnEntity>;
        private handleDecomposedMeshShape;
        private handleDecomposedMeshes;
        drawAny<E extends Inputs.Draw.Entity>(inputs: Inputs.Draw.DrawAny<THREEJS.Group, E>): Inputs.Draw.Drawn<E, THREEJS.Group>;
        protected drawResolved(inputs: Inputs.Draw.DrawAny<THREEJS.Group>): DrawnEntity;
        optionsSimple(inputs: Inputs.Draw.DrawBasicGeometryOptions): Inputs.Draw.DrawBasicGeometryOptions;
        optionsFrame(inputs: Inputs.Draw.DrawFrameOptions): Inputs.Draw.DrawFrameOptions;
        optionsOcctShape(inputs: Inputs.Draw.DrawOcctShapeOptions): Inputs.Draw.DrawOcctShapeOptions;
        optionsOcctSheet(inputs: Inputs.Draw.DrawOcctSheetOptions): Inputs.Draw.DrawOcctSheetOptions;
        optionsOcctDocument(inputs: Inputs.Draw.DrawOcctDocumentOptions): Inputs.Draw.DrawOcctDocumentOptions;
        optionsMeshing(inputs: Inputs.Draw.DrawMeshingOptions): Inputs.Draw.DrawMeshingOptions;
        optionsEdges(inputs: Inputs.Draw.DrawEdgesOptions): Inputs.Draw.DrawEdgesOptions;
        optionsAnnotations(inputs: Inputs.Draw.DrawAnnotationsOptions): Inputs.Draw.DrawAnnotationsOptions;
        optionsHatchedSection(inputs: Inputs.Draw.DrawHatchedSectionOptions): Inputs.Draw.DrawHatchedSectionOptions;
        optionsRecipeMeshes(inputs: Inputs.Draw.DrawRecipeMeshesOptions): Inputs.Draw.DrawRecipeMeshesOptions;
        setRecipeElementsVisible(inputs: Inputs.Draw.RecipeElementsVisibilityDto<THREEJS.Group>): void;
        setRecipeElementsColour(inputs: Inputs.Draw.RecipeElementsColourDto<THREEJS.Group>): void;
        recipeElementOfPick(inputs: Inputs.Draw.RecipeElementPickDto<THREEJS.Group, THREEJS.Object3D>): string | undefined;
        createTexture(inputs: Inputs.Draw.GenericTextureDto): THREEJS.Texture;
        createPBRMaterial(inputs: Inputs.Draw.GenericPBRMaterialDto): THREEJS.MeshStandardMaterial;
        private handleJscadMesh;
        private handleJscadMeshes;
        private handleManifoldShape;
        private handleManifoldShapes;
        private handleManifoldMesh;
        private handleManifoldMeshes;
        private handleRecipeMeshes;
        private handleOcctShape;
        private handleOcctShapes;
        private handleShapeWithAppearance;
        private handleShapesWithAppearance;
        private handleDesignBuild;
        private handleLine;
        private handlePoint;
        private handleJscadPath;
        private handleJscadPaths;
        private handlePolyline;
        private handleVerbCurve;
        private handleVerbSurface;
        private handleFrames;
        private handlePolylines;
        private handleLines;
        private handlePoints;
        private handleVerbCurves;
        private handleVerbSurfaces;
        private handleTag;
        private handleTags;
        private updateAny;
        private basicOptions;
        private occtOptions;
        private manifoldOptions;
        private handle;
        private handleAsync;
        private applyGlobalSettingsAndMetadataAndShadowCasting;
    }
    declare class ThreeJSCamera {
        private readonly context;
        orbitCamera: ThreeJSOrbitCamera;
    }
    type;
    {
        OrbitCameraInstance, InputHandler, OrbitCameraController;
    }
    ;
    declare class ThreeJSOrbitCamera {
        private readonly context;
        create(inputs: Inputs.ThreeJSCamera.OrbitCameraDto): OrbitCameraController;
        setPivotPoint(inputs: Inputs.ThreeJSCamera.PivotPointDto): void;
        getPivotPoint(inputs: Inputs.ThreeJSCamera.PivotPointDto): Inputs.Base.Point3;
        focusOnObject(inputs: Inputs.ThreeJSCamera.FocusObjectDto): void;
        resetCamera(inputs: Inputs.ThreeJSCamera.ResetCameraDto): void;
        getDistance(inputs: Inputs.ThreeJSCamera.OrbitCameraControllerDto): number;
        setDistance(inputs: Inputs.ThreeJSCamera.ResetCameraDto): void;
        getYaw(inputs: Inputs.ThreeJSCamera.OrbitCameraControllerDto): number;
        getPitch(inputs: Inputs.ThreeJSCamera.OrbitCameraControllerDto): number;
        setDistanceLimits(inputs: Inputs.ThreeJSCamera.SetDistanceLimitsDto): void;
        setPitchLimits(inputs: Inputs.ThreeJSCamera.SetPitchLimitsDto): void;
        private createOrbitCameraInstance;
        private createMouseInput;
        private createTouchInput;
        private createKeyboardInput;
    }
    declare function createOrbitCamera(inputs: Inputs.ThreeJSCamera.OrbitCameraDto & {
        scene: THREEJS.Scene;
        domElement?: HTMLElement;
    }): OrbitCameraController;
    declare function initThreeJS(inputs?: ThreeJSScene.InitThreeJSDto): InitThreeJSResult;
    declare class ThreeJS {
        private readonly context;
        camera: ThreeJSCamera;
    }
    declare class BaseBitByBit {
        readonly geometryHelper: GeometryHelper;
        readonly math: MathBitByBit;
        readonly vector: Vector;
        readonly transforms: Transforms;
        readonly lists: Lists;
        readonly point: Point;
        readonly line: Line;
        readonly polyline: Polyline;
        readonly mesh: MeshBitByBit;
        readonly textService: TextBitByBit;
        readonly io: IoBitByBit;
        readonly frame: Frame;
        readonly color: Color;
        readonly logic: Logic;
        readonly dates: Dates;
        readonly engineering: Engineering;
        readonly recipes: Recipes;
        private checked;
        get settings(): BitbybitSettings;
        set settings(settings: BitbybitSettings);
        constructor();
    }
    declare class Color {
        private readonly math;
        constructor(math: MathBitByBit);
        hexColor(inputs: Inputs.Color.HexDto): Inputs.Base.Color;
        rgb255Color(inputs: Inputs.Color.Rgb255Dto): Inputs.Base.ColorRGB;
        rgb1Color(inputs: Inputs.Color.Rgb1Dto): Inputs.Base.ColorRGB;
        rgba255Color(inputs: Inputs.Color.Rgba255Dto): Inputs.Base.ColorRGBA;
        rgba1Color(inputs: Inputs.Color.Rgba1Dto): Inputs.Base.ColorRGBA;
        rgbAtomic255Color(inputs: Inputs.Color.RgbAttomic255Dto): Inputs.Base.ColorRGB;
        rgbAtomic1Color(inputs: Inputs.Color.RgbAttomic1Dto): Inputs.Base.ColorRGB;
        hexToRgb(inputs: Inputs.Color.HexDto): Inputs.Base.ColorRGB;
        hexToRgba(inputs: Inputs.Color.HexAlphaDto): string;
        hslToHex(inputs: Inputs.Color.HslDto): Inputs.Base.Color;
        rgbToHex(inputs: Inputs.Color.RGBMinMaxDto): Inputs.Base.Color;
        rgbObjToHex(inputs: Inputs.Color.RGBObjectMaxDto): Inputs.Base.Color;
        hexToRgbMapped(inputs: Inputs.Color.HexDtoMapped): Inputs.Base.ColorRGB;
        getRedParam(inputs: Inputs.Color.HexDtoMapped): number;
        getGreenParam(inputs: Inputs.Color.HexDtoMapped): number;
        getBlueParam(inputs: Inputs.Color.HexDtoMapped): number;
        rgbToRed(inputs: Inputs.Color.RGBObjectDto): number;
        rgbToGreen(inputs: Inputs.Color.RGBObjectDto): number;
        rgbToBlue(inputs: Inputs.Color.RGBObjectDto): number;
        invert(inputs: Inputs.Color.InvertHexDto): Inputs.Base.Color;
        srgbToLinear(inputs: Inputs.Color.ChannelDto): number;
        linearToSrgb(inputs: Inputs.Color.ChannelDto): number;
    }
    declare class Dates {
        toDateString(inputs: Inputs.Dates.DateDto): string;
        toISOString(inputs: Inputs.Dates.DateDto): string;
        toJSON(inputs: Inputs.Dates.DateDto): string;
        toString(inputs: Inputs.Dates.DateDto): string;
        toTimeString(inputs: Inputs.Dates.DateDto): string;
        toUTCString(inputs: Inputs.Dates.DateDto): string;
        now(): Date;
        createDate(inputs: Inputs.Dates.CreateDateDto): Date;
        createDateUTC(inputs: Inputs.Dates.CreateDateDto): Date;
        createFromUnixTimeStamp(inputs: Inputs.Dates.CreateFromUnixTimeStampDto): Date;
        parseDate(inputs: Inputs.Dates.DateStringDto): number;
        getDayOfMonth(inputs: Inputs.Dates.DateDto): number;
        getWeekday(inputs: Inputs.Dates.DateDto): number;
        getYear(inputs: Inputs.Dates.DateDto): number;
        getMonth(inputs: Inputs.Dates.DateDto): number;
        getHours(inputs: Inputs.Dates.DateDto): number;
        getMinutes(inputs: Inputs.Dates.DateDto): number;
        getSeconds(inputs: Inputs.Dates.DateDto): number;
        getMilliseconds(inputs: Inputs.Dates.DateDto): number;
        getTime(inputs: Inputs.Dates.DateDto): number;
        getUTCYear(inputs: Inputs.Dates.DateDto): number;
        getUTCMonth(inputs: Inputs.Dates.DateDto): number;
        getUTCDay(inputs: Inputs.Dates.DateDto): number;
        getUTCHours(inputs: Inputs.Dates.DateDto): number;
        getUTCMinutes(inputs: Inputs.Dates.DateDto): number;
        getUTCSeconds(inputs: Inputs.Dates.DateDto): number;
        getUTCMilliseconds(inputs: Inputs.Dates.DateDto): number;
        setYear(inputs: Inputs.Dates.DateYearDto): Date;
        setMonth(inputs: Inputs.Dates.DateMonthDto): Date;
        setDayOfMonth(inputs: Inputs.Dates.DateDayDto): Date;
        setHours(inputs: Inputs.Dates.DateHoursDto): Date;
        setMinutes(inputs: Inputs.Dates.DateMinutesDto): Date;
        setSeconds(inputs: Inputs.Dates.DateSecondsDto): Date;
        setMilliseconds(inputs: Inputs.Dates.DateMillisecondsDto): Date;
        setTime(inputs: Inputs.Dates.DateTimeDto): Date;
        setUTCYear(inputs: Inputs.Dates.DateYearDto): Date;
        setUTCMonth(inputs: Inputs.Dates.DateMonthDto): Date;
        setUTCDay(inputs: Inputs.Dates.DateDayDto): Date;
        setUTCHours(inputs: Inputs.Dates.DateHoursDto): Date;
        setUTCMinutes(inputs: Inputs.Dates.DateMinutesDto): Date;
        setUTCSeconds(inputs: Inputs.Dates.DateSecondsDto): Date;
        setUTCMilliseconds(inputs: Inputs.Dates.DateMillisecondsDto): Date;
    }
    declare class Engineering {
        readonly mechanical: EngineeringMechanical;
        readonly sheetMetal: EngineeringSheetMetal;
        constructor();
    }
    declare class EngineeringBearingsAnsi {
        ballBearingSizes(inputs: Inputs.Engineering.AnsiBallBearingSizesDto): BallBearingSizes;
        designations(): AnsiBallBearingDesignation[];
    }
    declare class EngineeringBearingsIso {
        ballBearingSizes(inputs: Inputs.Engineering.IsoBallBearingSizesDto): BallBearingSizes;
        designations(): IsoBallBearingDesignation[];
    }
    declare class EngineeringBearings {
        readonly iso: EngineeringBearingsIso;
        readonly ansi: EngineeringBearingsAnsi;
        constructor();
    }
    declare class EngineeringFastenersAnsi {
        clearanceHole(inputs: Inputs.Engineering.AnsiClearanceHoleDto): number;
        socketHeadCapScrewSizes(inputs: Inputs.Engineering.AnsiSizeDto): SocketHeadCapScrewSizes;
        flatHeadScrewSizes(inputs: Inputs.Engineering.AnsiSizeDto): FlatHeadScrewSizes;
        hexBoltSizes(inputs: Inputs.Engineering.AnsiHexBoltSizesDto): HexBoltSizes;
        flangeBoltSizes(inputs: Inputs.Engineering.AnsiFlangeBoltSizesDto): FlangeBoltSizes;
        hexNutSizes(inputs: Inputs.Engineering.AnsiSizeDto): HexNutSizes;
        flangeNutSizes(inputs: Inputs.Engineering.AnsiSizeDto): FlangeNutSizes;
        washerSizes(inputs: Inputs.Engineering.AnsiWasherSizesDto): WasherSizes;
        setScrewSizes(inputs: Inputs.Engineering.AnsiSetScrewSizesDto): SetScrewSizes;
    }
    declare class EngineeringFastenersIso {
        clearanceHole(inputs: Inputs.Engineering.IsoClearanceHoleDto): number;
        socketHeadCapScrewSizes(inputs: Inputs.Engineering.IsoSizeDto): SocketHeadCapScrewSizes;
        flatHeadScrewSizes(inputs: Inputs.Engineering.IsoSizeDto): FlatHeadScrewSizes;
        hexBoltSizes(inputs: Inputs.Engineering.IsoHexBoltSizesDto): HexBoltSizes;
        flangeBoltSizes(inputs: Inputs.Engineering.IsoFlangeBoltSizesDto): FlangeBoltSizes;
        hexNutSizes(inputs: Inputs.Engineering.IsoSizeDto): HexNutSizes;
        flangeNutSizes(inputs: Inputs.Engineering.IsoFlangeNutSizesDto): FlangeNutSizes;
        washerSizes(inputs: Inputs.Engineering.IsoSizeDto): WasherSizes;
        setScrewSizes(inputs: Inputs.Engineering.IsoSetScrewSizesDto): SetScrewSizes;
        chamferedWasherSizes(inputs: Inputs.Engineering.IsoSizeDto): ChamferedWasherSizes;
    }
    declare class EngineeringFasteners {
        readonly iso: EngineeringFastenersIso;
        readonly ansi: EngineeringFastenersAnsi;
        constructor();
    }
    declare class EngineeringGears {
        spurGearSizes(inputs: Inputs.Engineering.SpurGearSizesDto): GearSizes;
        spurGearOutline(inputs: Inputs.Engineering.SpurGearOutlineDto): Inputs.Base.Point3[];
        ringGearSizes(inputs: Inputs.Engineering.RingGearSizesDto): GearSizes;
        ringGearOutline(inputs: Inputs.Engineering.RingGearOutlineDto): Inputs.Base.Point3[];
        helicalGearSizes(inputs: Inputs.Engineering.HelicalGearSizesDto): HelicalGearSizes;
        helicalGearOutline(inputs: Inputs.Engineering.HelicalGearOutlineDto): Inputs.Base.Point3[];
        bevelGearSizes(inputs: Inputs.Engineering.BevelGearSizesDto): BevelGearSizes;
        bevelGearOutline(inputs: Inputs.Engineering.BevelGearOutlineDto): Inputs.Base.Point3[];
        gearPair(inputs: Inputs.Engineering.GearPairDto): GearPairSizes;
        internalGearPair(inputs: Inputs.Engineering.InternalGearPairDto): InternalGearPairSizes;
        planetarySet(inputs: Inputs.Engineering.PlanetarySetDto): PlanetarySet;
        rackSizes(inputs: Inputs.Engineering.RackSizesDto): RackSizes;
        rackOutline(inputs: Inputs.Engineering.RackOutlineDto): Inputs.Base.Point3[];
        moduleFromDiametralPitch(inputs: Inputs.Engineering.ModuleFromDiametralPitchDto): number;
    }
    declare class EngineeringKeysAnsi {
        parallelKeySizes(inputs: Inputs.Engineering.AnsiParallelKeySizesDto): ParallelKeySizes;
    }
    declare class EngineeringKeysDin {
        parallelKeySizes(inputs: Inputs.Engineering.DinParallelKeySizesDto): ParallelKeySizes;
    }
    declare class EngineeringKeys {
        readonly din: EngineeringKeysDin;
        readonly ansi: EngineeringKeysAnsi;
        constructor();
    }
    declare class EngineeringKnurlsAnsi {
        knurlSizes(inputs: Inputs.Engineering.AnsiKnurlSizesDto): KnurlSizes;
    }
    declare class EngineeringKnurlsDin {
        knurlSizes(inputs: Inputs.Engineering.DinKnurlSizesDto): KnurlSizes;
    }
    declare class EngineeringKnurls {
        readonly din: EngineeringKnurlsDin;
        readonly ansi: EngineeringKnurlsAnsi;
        constructor();
    }
    declare class EngineeringMechanical {
        readonly gears: EngineeringGears;
        readonly threads: EngineeringThreads;
        readonly fasteners: EngineeringFasteners;
        readonly bearings: EngineeringBearings;
        readonly keys: EngineeringKeys;
        readonly retainingRings: EngineeringRetainingRings;
        readonly splines: EngineeringSplines;
        readonly knurls: EngineeringKnurls;
        readonly springs: EngineeringSprings;
        constructor();
    }
    declare class EngineeringRetainingRingsAnsi {
        retainingRingSizes(inputs: Inputs.Engineering.AnsiRetainingRingSizesDto): RetainingRingSizes;
        diameters(inputs: Inputs.Engineering.AnsiRetainingRingDiametersDto): number[];
    }
    declare class EngineeringRetainingRingsDin {
        retainingRingSizes(inputs: Inputs.Engineering.DinRetainingRingSizesDto): RetainingRingSizes;
        diameters(inputs: Inputs.Engineering.DinRetainingRingDiametersDto): number[];
    }
    declare class EngineeringRetainingRings {
        readonly din: EngineeringRetainingRingsDin;
        readonly ansi: EngineeringRetainingRingsAnsi;
        constructor();
    }
    declare class EngineeringSplinesAnsi {
        involuteSplineSizes(inputs: Inputs.Engineering.AnsiInvoluteSplineSizesDto): InvoluteSplineSizes;
    }
    declare class EngineeringSplinesDin {
        involuteSplineSizes(inputs: Inputs.Engineering.DinInvoluteSplineSizesDto): InvoluteSplineSizes;
    }
    declare class EngineeringSplines {
        readonly din: EngineeringSplinesDin;
        readonly ansi: EngineeringSplinesAnsi;
        constructor();
    }
    declare class EngineeringSprings {
        compressionSpringPath(inputs: Inputs.Engineering.CompressionSpringPathDto): CompressionSpringPath;
    }
    declare class EngineeringThreadsAnsi {
        thread(inputs: Inputs.Engineering.AnsiThreadDto): AnsiThreadSizes;
        sizes(): AnsiThreadSize[];
    }
    declare class EngineeringThreadsIso {
        thread(inputs: Inputs.Engineering.IsoThreadDto): IsoThreadSizes;
        sizes(): IsoThreadSize[];
    }
    declare class EngineeringThreads {
        readonly iso: EngineeringThreadsIso;
        readonly ansi: EngineeringThreadsAnsi;
        constructor();
    }
    declare class EngineeringBendsDin {
        kFactor(inputs: Inputs.Engineering.DinKFactorDto): number;
        kFactorOfCompensation(inputs: Inputs.Engineering.DinKFactorOfCompensationDto): number;
        flangeLength(inputs: Inputs.Engineering.DinFlangeLengthDto): number;
    }
    declare class EngineeringBends {
        readonly din: EngineeringBendsDin;
        constructor();
        bendSizes(inputs: Inputs.Engineering.BendSizesDto): BendSizes;
        kFactorOfAllowance(inputs: Inputs.Engineering.KFactorOfAllowanceDto): number;
        kFactorOfDeduction(inputs: Inputs.Engineering.KFactorOfDeductionDto): number;
        jogRise(inputs: Inputs.Engineering.JogRiseDto): number;
        flangeSection(inputs: Inputs.Engineering.FlangeSectionDto): FlangeSection;
        hemSection(inputs: Inputs.Engineering.HemSectionDto): FlangeSection;
        foldSection(inputs: Inputs.Engineering.FoldSectionDto): FoldSection;
    }
    declare class EngineeringSheetMetal {
        readonly bends: EngineeringBends;
        constructor();
    }
    declare class Frame {
        private readonly vector;
        private readonly math;
        private readonly geometryHelper;
        constructor(vector: Vector, math: MathBitByBit, geometryHelper: GeometryHelper);
        create(inputs: Inputs.Frame.CreateFrameDto): Inputs.Base.Frame;
        world(): Inputs.Base.Frame;
        xy(inputs: Inputs.Frame.OriginDto): Inputs.Base.Frame;
        yz(inputs: Inputs.Frame.OriginDto): Inputs.Base.Frame;
        zx(inputs: Inputs.Frame.OriginDto): Inputs.Base.Frame;
        fromThreePoints(inputs: Inputs.Frame.ThreePointsDto): Inputs.Base.Frame;
        fromPointAndNormal(inputs: Inputs.Frame.PointAndNormalDto): Inputs.Base.Frame;
        bestFit(inputs: Inputs.Frame.BestFitDto): Inputs.Base.Frame;
        origin(inputs: Inputs.Frame.FrameDto): Inputs.Base.Point3;
        normal(inputs: Inputs.Frame.FrameDto): Inputs.Base.Vector3;
        direction(inputs: Inputs.Frame.FrameDto): Inputs.Base.Vector3;
        yDirection(inputs: Inputs.Frame.FrameDto): Inputs.Base.Vector3;
        translate(inputs: Inputs.Frame.TranslateDto): Inputs.Base.Frame;
        translateFrames(inputs: Inputs.Frame.TranslateFramesDto): Inputs.Base.Frame[];
        offset(inputs: Inputs.Frame.OffsetDto): Inputs.Base.Frame;
        offsetFrames(inputs: Inputs.Frame.OffsetFramesDto): Inputs.Base.Frame[];
        rotate(inputs: Inputs.Frame.RotateDto): Inputs.Base.Frame;
        rotateFrames(inputs: Inputs.Frame.RotateFramesDto): Inputs.Base.Frame[];
        flip(inputs: Inputs.Frame.FrameDto): Inputs.Base.Frame;
        flipFrames(inputs: Inputs.Frame.FramesDto): Inputs.Base.Frame[];
        frameToWorld(inputs: Inputs.Frame.ChildFrameDto): Inputs.Base.Frame;
        framesToWorld(inputs: Inputs.Frame.ChildFramesDto): Inputs.Base.Frame[];
        frameToLocal(inputs: Inputs.Frame.ChildFrameDto): Inputs.Base.Frame;
        framesToLocal(inputs: Inputs.Frame.ChildFramesDto): Inputs.Base.Frame[];
        pointToWorld(inputs: Inputs.Frame.FramePointDto): Inputs.Base.Point3;
        pointToLocal(inputs: Inputs.Frame.FramePointDto): Inputs.Base.Point3;
        pointsToWorld(inputs: Inputs.Frame.FramePointsDto): Inputs.Base.Point3[];
        pointsToLocal(inputs: Inputs.Frame.FramePointsDto): Inputs.Base.Point3[];
        vectorToWorld(inputs: Inputs.Frame.FrameVectorDto): Inputs.Base.Vector3;
        vectorToLocal(inputs: Inputs.Frame.FrameVectorDto): Inputs.Base.Vector3;
        toMatrix(inputs: Inputs.Frame.FrameDto): Inputs.Base.TransformMatrixes;
        fromMatrix(inputs: Inputs.Frame.TransformationDto): Inputs.Base.Frame;
        matrixFromTo(inputs: Inputs.Frame.FromToDto): Inputs.Base.TransformMatrixes;
        grid(inputs: Inputs.Frame.GridDto): Inputs.Base.Frame[];
        polar(inputs: Inputs.Frame.PolarDto): Inputs.Base.Frame[];
        hexGrid(inputs: Inputs.Frame.HexGridDto): Inputs.Base.Frame[];
        private alongWidest;
        private towardFirstPoint;
        private translated;
        private offsetBy;
        private turned;
        private flipped;
        private combined;
        private withLargestPositive;
        private matrixBetween;
        private axesOf;
        private axesOfEach;
        private axisOf;
        private squared;
        private frameOf;
        private pointOf;
        private vectorOf;
        private pointsOf;
        private numberOf;
        private countOf;
    }
    declare class GeometryHelper {
        transformControlPoints(transformation: Inputs.Base.TransformMatrixes | Inputs.Base.TransformMatrixes[], transformedControlPoints: Inputs.Base.Point3[]): Inputs.Base.Point3[];
        getFlatTransformations(transformation: Inputs.Base.TransformMatrixes | Inputs.Base.TransformMatrixes[]): Inputs.Base.TransformMatrixes;
        getArrayDepth: (value: unknown) => number;
        transformPointsByMatrixArray(points: Inputs.Base.Point3[], transform: Inputs.Base.TransformMatrix): Inputs.Base.Point3[];
        transformPointsCoordinates(points: Inputs.Base.Point3[], transform: Inputs.Base.TransformMatrix): Inputs.Base.Point3[];
        removeAllDuplicateVectors(vectors: number[][], tolerance?: number): number[][];
        removeConsecutiveVectorDuplicates(vectors: number[][], checkFirstAndLast?: boolean, tolerance?: number): number[][];
        vectorsTheSame(vec1: number[], vec2: number[], tolerance: number): boolean;
        approxEq(num1: number, num2: number, tolerance: number): boolean;
        removeConsecutivePointDuplicates(points: Inputs.Base.Point3[], checkFirstAndLast?: boolean, tolerance?: number): Inputs.Base.Point3[];
        arePointsTheSame(pointA: Inputs.Base.Point3 | Inputs.Base.Point2, pointB: Inputs.Base.Point3 | Inputs.Base.Point2, tolerance: number): boolean;
        private transformCoordinates;
    }
    declare const HUE_DEGREES_PER_STEP = 30;
    declare const HUE_STEPS = 12;
    declare const HUE_RISE_START = 3;
    declare const HUE_FALL_START = 9;
    declare const RED_OFFSET = 0;
    declare const GREEN_OFFSET = 8;
    declare const BLUE_OFFSET = 4;
    declare const HEX_LEAD = 16777216;
    declare const RED_PLACE = 65536;
    declare const GREEN_PLACE = 256;
    declare function hexChannels(text: string): [
        number,
        number,
        number
    ] | undefined;
    declare function hexOfChannels(channels: readonly [
        number,
        number,
        number
    ]): string;
    declare function hslChannels(hue: number, saturation: number, lightness: number): [
        number,
        number,
        number
    ];
    declare function srgbToLinear(channel: number): number;
    declare function linearToSrgb(channel: number): number;
    declare const CHANNEL_MAX = 255;
    declare const PERCENT = 100;
    declare const RGB_CHANNELS = 3;
    declare const RGB_WITH_ALPHA = 4;
    declare const SHORT_HEX_DIGITS = 3;
    declare const SHORT_HEX_WITH_ALPHA_DIGITS = 4;
    declare const LONG_HEX_DIGITS = 6;
    declare const LONG_HEX_WITH_ALPHA_DIGITS = 8;
    declare const CSS_NAMED_COLORS: ReadonlyMap<string, string>;
    declare function cssColorHex(text: string): string | undefined;
    declare const HERMITE_THIRD: number;
    declare const FIT_SAMPLES = 8;
    declare const FLATNESS_SHARES: number[];
    declare const DEEPEST_SPLIT = 18;
    declare const HALF = 0.5;
    type Point3 = Inputs.Base.Point3;
    interface CubicPiece {
        readonly start: Point3;
        readonly control1: Point3;
        readonly control2: Point3;
        readonly end: Point3;
    }
    interface PointAndTangent {
        readonly point: Point3;
        readonly tangent: Point3;
    }
    interface PiecesBounds {
        readonly min: Point3;
        readonly max: Point3;
    }
    declare const bezierPointAndTangent: (piece: BezierPiece, parameter: number) => PointAndTangent;
    declare const bezierPoint: (piece: BezierPiece, parameter: number) => Point3;
    declare const cubicsOfPiece: (piece: BezierPiece, tolerance: number, budget?: WorkBudget) => CubicPiece[];
    declare const samplesOfPiece: (piece: BezierPiece, tolerance: number, budget?: WorkBudget) => Point3[];
    declare const bezierPiecesBounds: (pieces: readonly BezierPiece[], tolerance: number, budget?: WorkBudget) => PiecesBounds;
    declare const QUARTER_TURN: number;
    declare const BULGE_TURN_SHARE = 4;
    declare const PIECE_SLACK = 1e-9;
    declare const LEAST_RELATIVE_TOLERANCE = 1e-9;
    declare const FRAME_AXES: readonly number[];
    type Point3 = Inputs.Base.Point3;
    type Vec3 = Inputs.Base.Vector3;
    interface EllipseFrame {
        readonly center: Point3;
        readonly xAxis: Vec3;
        readonly yAxis: Vec3;
    }
    interface ConicArc {
        readonly frame: EllipseFrame;
        readonly start: number;
        readonly sweep: number;
    }
    declare const angleWithinTurn: (angle: number, turn: number) => number;
    declare const ellipseFramePoint: (frame: EllipseFrame, angle: number) => Point3;
    declare const conicArcOfEllipseArc: (arc: EllipseArc2) => ConicArc;
    declare const conicArcSamples: (arc: ConicArc, tolerance: number, budget?: WorkBudget) => Point3[];
    declare const conicArcAsNurbs: (arc: ConicArc) => NurbsCurveForm;
    declare const bulgeArcOf: (start: Point3, end: Point3, bulge: number) => ConicArc;
    declare const bulgeOfSweep: (sweep: number) => number;
    declare const conicArcExtremes: (arc: ConicArc, axes?: readonly number[]) => Point3[];
    declare const principalArcOf: (arc: ConicArc) => ConicArc;
    type Point3 = Inputs.Base.Point3;
    interface NurbsCurveForm {
        readonly degree: number;
        readonly points: readonly Point3[];
        readonly weights: readonly number[];
        readonly knots: readonly number[];
    }
    interface BezierPiece {
        readonly points: readonly Point3[];
        readonly weights: readonly number[];
    }
    declare const clampedUniformKnots: (pointCount: number, degree: number) => number[];
    declare const periodicUniformForm: (points: readonly Point3[], weights: readonly number[], degree: number) => NurbsCurveForm;
    declare const insertKnot: (form: NurbsCurveForm, parameter: number, times?: number) => NurbsCurveForm;
    declare const clampedForm: (form: NurbsCurveForm) => NurbsCurveForm;
    declare const bezierPiecesOf: (form: NurbsCurveForm, budget?: WorkBudget) => BezierPiece[];
    declare const isRationalPiece: (piece: BezierPiece) => boolean;
    type Point3 = Inputs.Base.Point3;
    type Homogeneous = [
        number,
        number,
        number,
        number
    ];
    declare const liftedPoint: (point: Point3, weight: number) => Homogeneous;
    declare const projectedPoint: (point: Homogeneous) => Point3;
    declare const blendedPoint: (from: Homogeneous, to: Homogeneous, share: number) => Homogeneous;
    declare const expandedKnots: (knots: readonly number[], multiplicities: readonly number[]) => number[];
    declare const knotDomain: (degree: number, knots: readonly number[]) => [
        number,
        number
    ];
    declare const nurbsCurvePoint: (degree: number, points: readonly Point3[], weights: readonly number[] | undefined, knots: readonly number[], t: number) => Point3;
    declare const nurbsSurfacePoint: (degrees: readonly [
        number,
        number
    ], net: readonly (readonly Point3[])[], weights: readonly (readonly number[])[] | undefined, knots: readonly [
        readonly number[],
        readonly number[]
    ], u: number, v: number) => Point3;
    type Point2 = Inputs.Base.Point2;
    type Point3 = Inputs.Base.Point3;
    declare const refinedSurfaceMesh: (uv: readonly Point2[], positions: readonly Point3[], loops: readonly (readonly number[])[], pointAt: (u: number, v: number) => Point3) => RefinedSurfaceMesh;
    declare function crc32(data: Uint8Array): number;
    declare const writerBudgetOf: (parts: readonly DrawingPart[]) => WorkBudget;
    declare const ARROW_WIDTH_SHARE: number;
    declare const TEXT_GAP_SHARE: number;
    declare const EXTENSION_GAP_SHARE: number;
    declare const EXTENSION_OVERSHOOT_SHARE: number;
    declare const ARROWS_INSIDE_ROOM: number;
    declare const ARROW_TAIL_SHARE: number;
    declare const ARC_TOLERANCE_SHARE: number;
    declare const MOST_DECIMAL_PLACES = 15;
    declare const TOLERANCE_DECIMAL_PLACES = 6;
    declare const UPRIGHT_SLACK = 1e-9;
    declare const DIAMETER_SIGN = "\u2300";
    declare const RADIUS_SIGN = "R";
    declare const DEGREE_SIGN = "\u00B0";
    declare const PLUS_MINUS_SIGN = "\u00B1";
    declare const dimensionExtentOf: (dimension: Resolved.IO.DrawingDimensionDto) => Inputs.IO.DrawingExtentDto;
    declare const dimensionPictureOf: (dimension: Resolved.IO.DrawingDimensionDto) => Inputs.IO.DrawingDimensionPictureDto;
    type Point2 = Inputs.Base.Point2;
    type Point3 = Inputs.Base.Point3;
    type Vec3 = Inputs.Base.Vector3;
    declare const ocsAxesOf: (normal: Vec3) => FrameAxes;
    declare const circleArcOf: (segment: DrawingCircle | DrawingArc) => ConicArc;
    declare const ellipseArcOf: (segment: DrawingEllipse) => ConicArc;
    declare const pointsMeet: (a: Point2 | undefined, b: Point2) => boolean;
    declare const meetsReversed: (end: Point2 | undefined, start: Point2, finish: Point2) => boolean;
    declare const polylineSpans: (polyline: DrawingPolyline) => number;
    declare const polylineSpanEnd: (polyline: DrawingPolyline, span: number) => Point3;
    declare const bulgeArcOfSpan: (polyline: DrawingPolyline, span: number) => ConicArc | undefined;
    declare const segmentSamples: (segment: DrawingSpline | DrawingEllipse, tolerance: number, budget?: WorkBudget) => readonly Point3[];
    declare const drawingBounds: (parts: readonly DrawingPart[], tolerance: number, budget?: WorkBudget) => DrawingBounds | undefined;
    declare const drawingSize: (bounds: DrawingBounds | undefined, axes?: number) => number;
    declare const patternUnitOf: (bounds: DrawingBounds | undefined) => number;
    type Point2 = Inputs.Base.Point2;
    type Segment2 = Inputs.Base.Segment2;
    declare const hatchOutlinesOf: (hatch: DrawingHatch, tolerance: number, budget?: WorkBudget) => Point2[][];
    declare const clippedHatchLinesOf: (hatch: DrawingHatch, tolerance: number, property: string, budget?: WorkBudget) => Segment2[];
    declare const hatchFamiliesOf: (hatch: DrawingHatch) => DrawingHatchFamily[];
    declare const hatchLinesOf: (hatch: DrawingHatch, tolerance: number, property: string, budget?: WorkBudget) => Segment2[];
    declare const drawingLoopsOf: (paths: readonly DrawingPath[], tolerance: number, budget?: WorkBudget) => DrawingLoop[];
    declare const isDrawable: (value: unknown) => value is number;
    declare const finiteNumber: (value: unknown, property: string) => number;
    declare const positiveNumber: (value: unknown, property: string) => number;
    declare const segmentKindOf: (segment: unknown) => DrawingSegment["kind"] | undefined;
    declare const drawingPathOf: (path: Inputs.IO.DrawingPathDto | undefined, property: string) => DrawingPath;
    declare const drawingTextOf: (text: unknown, property: string) => DrawingText;
    declare const drawingHatchOf: (hatch: unknown, property: string) => DrawingHatch;
    declare const drawingPartsOf: (parts: readonly unknown[] | undefined, property: string) => DrawingPart[];
    declare const scaledDrawingParts: (parts: readonly unknown[] | undefined, factor: unknown, property: string) => Inputs.IO.DrawingPartDto[];
    type Point3 = Inputs.Base.Point3;
    declare const textInked: (text: DrawingText) => boolean;
    declare const textStartOf: (text: DrawingText) => Point3;
    declare const textEndOf: (text: DrawingText) => Point3;
    declare const textCornersOf: (text: DrawingText) => Point3[];
    declare const textStrokesOf: (text: DrawingText) => Point3[][];
    type Point3 = Inputs.Base.Point3;
    type Vec3 = Inputs.Base.Vector3;
    interface DrawingLine {
        readonly kind: "line";
        readonly start: Point3;
        readonly end: Point3;
    }
    interface DrawingCircle {
        readonly kind: "circle";
        readonly center: Point3;
        readonly radius: number;
        readonly normal: Vec3;
    }
    interface DrawingArc {
        readonly kind: "arc";
        readonly center: Point3;
        readonly radius: number;
        readonly startAngle: number;
        readonly endAngle: number;
        readonly startDegrees: number;
        readonly endDegrees: number;
        readonly normal: Vec3;
    }
    interface DrawingPolyline {
        readonly kind: "polyline";
        readonly points: readonly Point3[];
        readonly bulges: readonly number[];
        readonly closed: boolean;
        readonly planar: boolean;
    }
    interface DrawingEllipse {
        readonly kind: "ellipse";
        readonly center: Point3;
        readonly majorAxis: Vec3;
        readonly ratio: number;
        readonly start: number;
        readonly end: number;
        readonly normal: Vec3;
    }
    interface DrawingSpline {
        readonly kind: "spline";
        readonly curve: NurbsCurveForm;
    }
    type DrawingSegment = DrawingLine | DrawingCircle | DrawingArc | DrawingPolyline | DrawingEllipse | DrawingSpline;
    interface DrawingPath {
        readonly segments: readonly DrawingSegment[];
    }
    type DrawingTextAnchor = "start" | "middle" | "end";
    interface DrawingText {
        readonly value: string;
        readonly position: Point3;
        readonly height: number;
        readonly anchor: DrawingTextAnchor;
        readonly rotation: number;
        readonly rotationDegrees: number;
        readonly widthFactor: number;
        readonly width: number;
    }
    interface DrawingHatch {
        readonly boundaries: readonly DrawingPath[];
        readonly pattern: Inputs.IO.hatchPatternEnum;
        readonly angle: number;
        readonly spacing: number;
    }
    interface DrawingHatchFamily {
        readonly turn: HatchFamilyTurn;
        readonly angle: number;
        readonly direction: Inputs.Base.Point2;
        readonly across: Inputs.Base.Point2;
        readonly phase: number;
    }
    interface DrawingLoop {
        readonly points: readonly Inputs.Base.Point2[];
        readonly bulges: readonly number[];
    }
    interface DrawingPart {
        readonly layer: string;
        readonly color: string;
        readonly lineType: Inputs.IO.lineTypeEnum;
        readonly lineWeight: number | undefined;
        readonly paths: readonly DrawingPath[];
        readonly texts: readonly DrawingText[];
        readonly hatches: readonly DrawingHatch[];
    }
    interface DrawingBounds {
        readonly min: Point3;
        readonly max: Point3;
    }
    interface DrawingDimension {
        readonly kind: Inputs.IO.dimensionKindEnum;
        readonly start: Inputs.Base.Point2;
        readonly end: Inputs.Base.Point2;
        readonly direction: Inputs.Base.Vector2 | undefined;
        readonly offset: number;
        readonly sweep: number;
        readonly text: string;
        readonly textHeight: number;
        readonly arrowLength: number;
    }
    interface DimensionLayout {
        readonly lines: Inputs.Base.Point2[][];
        readonly fills: Inputs.Base.Point2[][];
        readonly text: DrawingText;
    }
    interface DimensionLine {
        readonly from: Inputs.Base.Point2;
        readonly to: Inputs.Base.Point2;
        readonly arrowAtFrom: boolean;
    }
    interface TextInk {
        readonly low: number;
        readonly high: number;
    }
    declare const SAME_POINT = 1e-10;
    declare const PERPENDICULAR_COSINE = 1e-9;
    declare const FULL_TURN_DEGREES = 360;
    declare const QUARTER_TURN_DEGREES = 90;
    declare const ARBITRARY_AXIS_LIMIT: number;
    declare const FORBIDDEN_LAYER_CHARACTERS: RegExp;
    declare const FIRST_PRINTABLE_CODE = 32;
    declare const DEFAULT_LAYER = "0";
    declare const POINT_SIZES: number[];
    declare const DEFAULT_SPLINE_DEGREE = 3;
    declare const HIGHEST_SPLINE_DEGREE = 25;
    declare const LARGEST_NUMBER = 1e+100;
    declare const LEAST_WEIGHT = 1e-100;
    declare const PATTERN_UNIT_SHARE: number;
    declare const LEAST_TOLERANCE_SHARE = 0.000001;
    declare const PLAN_AXES = 2;
    declare const SPACE_AXES = 3;
    declare const WRITER_WORK_PER_NUMBER: number;
    declare const WRITER_WORK_FLOOR: number;
    declare const WRITER_WORK_CEILING: number;
    declare const NUMBERS_PER_PART = 1;
    declare const NUMBERS_PER_TEXT = 8;
    declare const NUMBERS_PER_CHARACTER = 64;
    declare const NUMBERS_PER_HATCH = 4;
    declare const LONGEST_TEXT = 2000;
    declare const CONTROL_CHARACTER: RegExp;
    declare const JOIN_DISTANCE = 1e-9;
    declare const MOST_HATCH_LINES = 200000;
    declare const LEAST_LOOP_CORNERS = 3;
    type HatchFamilyTurn = 0 | typeof QUARTER_TURN_DEGREES;
    declare const HATCH_FAMILIES: Readonly<Record<string, readonly (readonly [
        HatchFamilyTurn,
        number
    ])[]>>;
    declare const ANCHOR_SHARES: Readonly<Record<"start" | "middle" | "end", number>>;
    declare const TEXT_ANCHORS: ReadonlySet<string>;
    declare const NUMBERS_PER_VERTEX = 4;
    declare const NUMBERS_PER_CURVE: Readonly<Record<"line" | "circle" | "arc" | "ellipse", number>>;
    interface LineTypePattern {
        readonly name: string;
        readonly description: string;
        readonly elements: readonly number[];
    }
    declare const LINE_TYPE_PATTERNS: Readonly<Record<string, LineTypePattern>>;
    declare const dxfTextValue: (value: string) => string;
    declare const writeText: (context: DxfEntityContext, text: DrawingText, style: DxfEntityStyle) => void;
    declare const writeHatch: (context: DxfEntityContext, hatch: DrawingHatch, style: DxfEntityStyle, property: string) => void;
    type Rgb = readonly [
        number,
        number,
        number
    ];
    declare const ACI_PALETTE: readonly Rgb[];
    declare const nearestAciIndex: (hex: string) => number;
    declare const trueColorOf: (hex: string) => number;
    interface DxfEntityStyle {
        readonly layer: string;
        readonly color: string;
        readonly lineType: Inputs.IO.lineTypeEnum | undefined;
        readonly lineWeight: number | undefined;
    }
    interface DxfEntityContext {
        readonly text: DxfText;
        readonly version: DxfVersion;
        readonly owner: string;
        readonly colorFormat: "aci" | "truecolor";
        readonly curveTolerance: number;
        readonly measurement: DxfMeasurement;
    }
    declare const isModern: (context: DxfEntityContext) => boolean;
    declare const openEntity: (context: DxfEntityContext, kind: string, style: DxfEntityStyle, owner?: string) => string;
    declare const writeSegment: (context: DxfEntityContext, segment: DrawingSegment, style: DxfEntityStyle) => void;
    declare const dxfTextOf: (data: unknown, property: string) => string;
    declare class DxfGenerator {
        generateDxf(model: Resolved.IO.DxfModelDto): string;
    }
    declare const planarTurnOf: (map: FrameAxes) => PlanarTurn | undefined;
    declare const plainDxfText: (value: string) => string;
    declare const readTextOf: (record: DxfEntityRecord) => ReadText | string | undefined;
    declare const placedText: (text: ReadText, turn: PlanarTurn, map: FrameAxes) => ReadText;
    declare const readHatchOf: (record: DxfEntityRecord, measurement: DxfMeasurement) => ReadHatch | string | undefined;
    declare const placedHatch: (hatch: ReadHatch, turn: PlanarTurn, map: FrameAxes, isPlaced: boolean) => ReadHatch;
    type DxfSegment = Inputs.IO.DrawingPathDto["segments"][number];
    declare const conicSegmentDto: (conic: ReadConic) => DxfSegment | undefined;
    declare const drawingDtoOf: (drawing: ReadDrawing) => Inputs.IO.DxfDrawingDto;
    type Point3 = Inputs.Base.Point3;
    type Vec3 = Inputs.Base.Vector3;
    interface PrincipalConic {
        readonly center: Point3;
        readonly normal: Vec3;
        readonly major: Vec3;
        readonly minor: number;
        readonly start: number;
        readonly end: number;
    }
    declare const translation: (offset: Vec3) => FrameAxes;
    declare const scaling: (x: number, y: number, z: number) => FrameAxes;
    declare const rotationAboutZ: (radians: number) => FrameAxes;
    declare const positiveConic: (conic: ReadConic) => ReadConic;
    declare const polylineSegments: (polyline: ReadPolyline) => ReadSegment[];
    declare const mappedSegments: (map: FrameAxes, segment: ReadSegment) => ReadSegment[];
    declare const principalConicOf: (conic: ReadConic) => PrincipalConic | undefined;
    type Point3 = Inputs.Base.Point3;
    type Vec3 = Inputs.Base.Vector3;
    declare const segmentWork: (segment: ReadSegment) => number;
    declare const recordPointOf: (record: DxfEntityRecord, codes: readonly number[], fallback?: Point3) => Point3;
    declare const recordNormalOf: (record: DxfEntityRecord) => Vec3;
    declare const readSegmentsOf: (record: DxfEntityRecord) => OwnSegments;
    type Point3 = Inputs.Base.Point3;
    type Vec3 = Inputs.Base.Vector3;
    interface DxfGroup {
        readonly code: number;
        readonly value: string;
        readonly line: number;
    }
    interface DxfEntityRecord {
        readonly type: string;
        readonly groups: readonly DxfGroup[];
        readonly vertices: readonly DxfEntityRecord[];
    }
    interface ReadLine {
        readonly kind: "line";
        readonly start: Point3;
        readonly end: Point3;
    }
    interface ReadConic {
        readonly kind: "conic";
        readonly center: Point3;
        readonly xAxis: Vec3;
        readonly yAxis: Vec3;
        readonly start: number;
        readonly sweep: number;
    }
    interface ReadPolyline {
        readonly kind: "polyline";
        readonly points: readonly Point3[];
        readonly bulges: readonly number[];
        readonly closed: boolean;
        readonly normal: Vec3;
    }
    interface ReadSpline {
        readonly kind: "spline";
        readonly curve: NurbsCurveForm;
    }
    interface ReadFitSpline {
        readonly kind: "fit";
        readonly points: readonly Point3[];
        readonly startTangent: Vec3 | undefined;
        readonly endTangent: Vec3 | undefined;
        readonly closed: boolean;
    }
    type ReadSegment = ReadLine | ReadConic | ReadPolyline | ReadSpline | ReadFitSpline;
    interface OwnSegments {
        readonly segments: readonly ReadSegment[];
        readonly work: number;
        readonly flaw: string | undefined;
        readonly skipped: string | undefined;
    }
    interface ReadStyle {
        readonly layer: string;
        readonly color: string;
        readonly lineType: Inputs.IO.lineTypeEnum;
    }
    interface PlanarTurn {
        readonly scale: number;
        readonly rotation: number;
    }
    interface ReadText {
        readonly value: string;
        readonly position: Point3;
        readonly height: number;
        readonly anchor: "start" | "middle" | "end";
        readonly rotation: number;
        readonly widthFactor: number;
    }
    interface ReadHatch {
        readonly boundaries: readonly (readonly ReadSegment[])[];
        readonly pattern: Inputs.IO.hatchPatternEnum;
        readonly angle: number;
        readonly spacing: number;
        readonly simplified: boolean;
    }
    interface ReadEntity {
        readonly style: ReadStyle;
        readonly segments: readonly ReadSegment[];
        readonly text?: ReadText;
        readonly hatch?: ReadHatch;
    }
    interface ReadLayer {
        readonly name: string;
        readonly color: string;
        readonly lineType: Inputs.IO.lineTypeEnum;
        readonly hidden: boolean;
    }
    interface ReadDrawing {
        readonly version: string;
        readonly unit: Inputs.Base.unitOfLengthEnum | undefined;
        readonly layers: readonly ReadLayer[];
        readonly entities: readonly ReadEntity[];
        readonly warnings: readonly string[];
    }
    declare const BINARY_SENTINEL = "AutoCAD Binary DXF";
    declare const QUOTED_LENGTH = 40;
    declare const MAX_INSERT_DEPTH = 16;
    declare const INSERT_WORK_PER_CHARACTER = 16;
    declare const INSERT_WORK_FLOOR = 500000;
    declare const INSERT_WORK_CEILING = 1000000;
    declare const ENTITY_WORK = 2;
    declare const COPY_WORK = 1;
    declare const LINE_WORK = 2;
    declare const CONIC_WORK = 2;
    declare const MAX_SPLINE_DEGREE = 25;
    declare const MAX_FIT_POINTS = 10000;
    declare const MAX_LISTED_NAMES = 5;
    declare const PAPER_SPACE = "1";
    declare const FROZEN_FLAG = 1;
    declare const XREF_FLAGS: number;
    declare const PERIODIC_FLAG = 2;
    declare const POLYFACE_FLAG = 64;
    declare const MESH_FLAG = 16;
    declare const SPLINE_FRAME_VERTEX_FLAG = 16;
    declare const BY_BLOCK = 0;
    declare const BY_LAYER = 256;
    declare const BLACK = "#000000";
    declare const BYTE = 255;
    declare const RED_SHIFT = 16;
    declare const GREEN_SHIFT = 8;
    declare const DEGREES_PER_TURN = 360;
    declare const SAME_SCALE = 1e-9;
    declare const UNIT_CODES: ReadonlyMap<number, Inputs.Base.unitOfLengthEnum>;
    declare const IMPERIAL_UNIT_CODES: ReadonlySet<number>;
    declare const UNIT_NAMES: ReadonlyMap<number, string>;
    declare const DRAWN_ENTITIES: Set<string>;
    declare const Y_OFFSET = 10;
    declare const Z_OFFSET = 20;
    declare const GROUP: {
        readonly name: 2;
        readonly variable: 9;
        readonly x: 10;
        readonly y: 20;
        readonly elevationZ: 30;
        readonly otherX: 11;
        readonly fitX: 11;
        readonly startTangentX: 12;
        readonly endTangentX: 13;
        readonly controlX: 10;
        readonly radius: 40;
        readonly ratio: 40;
        readonly knot: 40;
        readonly weight: 41;
        readonly startParameter: 41;
        readonly endParameter: 42;
        readonly bulge: 42;
        readonly scaleX: 41;
        readonly scaleY: 42;
        readonly scaleZ: 43;
        readonly columnStep: 44;
        readonly rowStep: 45;
        readonly startAngle: 50;
        readonly rotation: 50;
        readonly endAngle: 51;
        readonly lineType: 6;
        readonly layer: 8;
        readonly color: 62;
        readonly trueColor: 420;
        readonly flags: 70;
        readonly columns: 70;
        readonly degree: 71;
        readonly rows: 71;
        readonly elevation: 38;
        readonly space: 67;
    };
    declare const ANNOTATED_ENTITIES: Set<string>;
    declare const ANNOTATION_GROUP: {
        readonly text: 1;
        readonly otherY: 21;
        readonly height: 40;
        readonly widthFactor: 41;
        readonly patternScale: 41;
        readonly edgeWeight: 42;
        readonly baseX: 43;
        readonly baseY: 44;
        readonly offsetX: 45;
        readonly offsetY: 46;
        readonly dash: 49;
        readonly patternAngle: 52;
        readonly lineAngle: 53;
        readonly solid: 70;
        readonly justified: 72;
        readonly edgeType: 72;
        readonly hasBulge: 72;
        readonly verticalJustified: 73;
        readonly counterclockwise: 73;
        readonly rational: 73;
        readonly closedLoop: 73;
        readonly periodic: 74;
        readonly lineCount: 78;
        readonly dashCount: 79;
        readonly loopCount: 91;
        readonly loopFlags: 92;
        readonly vertexCount: 93;
        readonly edgeDegree: 94;
        readonly knotCount: 95;
        readonly pointCount: 96;
        readonly sources: 97;
        readonly fitCount: 97;
        readonly owner: 330;
    };
    declare const TEXT_JUSTIFIED: {
        readonly left: 0;
        readonly center: 1;
        readonly right: 2;
        readonly aligned: 3;
        readonly middle: 4;
        readonly fit: 5;
    };
    declare const TEXT_VERTICAL: {
        readonly baseline: 0;
        readonly bottom: 1;
        readonly middle: 2;
        readonly top: 3;
    };
    declare const MIDDLE_DROP_SHARE = 0.5;
    declare const HATCH_EDGE: {
        readonly line: 1;
        readonly arc: 2;
        readonly ellipse: 3;
        readonly spline: 4;
    };
    declare const HATCH_POLYLINE_FLAG = 2;
    declare const TEXT_CODES: RegExp;
    declare const TEXT_CONTROLS: RegExp;
    declare const SAME_TURN = 1e-9;
    declare const SAME_ANGLE_DEGREES = 0.000001;
    declare const readDxfDrawing: (text: string, includeHidden: boolean, annotated?: boolean) => ReadDrawing;
    type DxfVersion = "AC1009" | "AC1015";
    type DxfMeasurement = "imperial" | "metric";
    declare const dxfMeasurementOf: (unit: string | undefined) => DxfMeasurement;
    interface DxfLayerRow {
        readonly name: string;
        readonly color: string;
        readonly lineType: Inputs.IO.lineTypeEnum;
    }
    interface DxfLayout {
        readonly version: DxfVersion;
        readonly colorFormat: "aci" | "truecolor";
        readonly unit: string | undefined;
        readonly bounds: DrawingBounds | undefined;
        readonly layers: readonly DxfLayerRow[];
        readonly lineTypes: readonly Inputs.IO.lineTypeEnum[];
        readonly patternUnit: number;
    }
    interface DxfOwners {
        readonly modelSpace: string;
        readonly paperSpace: string;
    }
    declare const writeHeader: (text: DxfText, layout: DxfLayout) => number | undefined;
    declare const writeClasses: (text: DxfText, layout: DxfLayout) => void;
    declare const writeTables: (text: DxfText, layout: DxfLayout) => DxfOwners;
    declare const writeBlocks: (text: DxfText, layout: DxfLayout, owners: DxfOwners) => void;
    declare const writeObjects: (text: DxfText, layout: DxfLayout) => void;
    interface DxfTextLimit {
        readonly budget: WorkBudget;
        readonly property: string;
    }
    declare const realText: (value: number) => string;
    declare const encodedText: (value: string) => string;
    declare class DxfText {
        private readonly limit;
        private readonly pieces;
        private readonly encodedNames;
        private handle;
        constructor(firstHandle: number, limit?: DxfTextLimit);
        get budget(): WorkBudget;
        refuseWhenSpent(): void;
        pair(code: string, value: string): void;
        real(code: string, value: number): void;
        point(codes: readonly [
            number,
            number,
            number
        ], point: readonly [
            number,
            number,
            number
        ]): void;
        name(code: string, value: string): void;
        nextHandle(): string;
        peekHandle(): string;
        reserve(code: string): number;
        fill(slot: number, value: string): void;
        joined(): string;
        private tooLarge;
    }
    declare const dxfGroupsOf: (text: string) => DxfGroup[];
    declare const recordsOf: (groups: readonly DxfGroup[]) => DxfEntityRecord[];
    declare const numberIn: (group: DxfGroup) => number;
    declare const valueOf: (record: DxfEntityRecord, code: number) => string | undefined;
    declare const textOf: (record: DxfEntityRecord, code: number, fallback?: string) => string;
    declare const numberOf: (record: DxfEntityRecord, code: number, fallback: number) => number;
    declare const numbersOf: (record: DxfEntityRecord, code: number) => number[];
    declare const decodedText: (value: string) => string;
    declare const sectionsOf: (groups: readonly DxfGroup[]) => Map<string, DxfGroup[]>;
    declare const headerGroupOf: (header: readonly DxfGroup[], name: string) => DxfGroup | undefined;
    declare const DXF_FIRST_HANDLE = 32;
    declare const DXF_INSUNITS: Readonly<Record<string, string>>;
    declare const DXF_IMPERIAL_MEASUREMENT = "0";
    declare const DXF_METRIC_MEASUREMENT = "1";
    declare const DXF_HIGHEST_ASCII = 126;
    declare const DXF_HEX_WIDTH = 4;
    declare const DXF_VIEW_MARGIN = 1.1;
    declare const DXF_VIEW_ASPECT = 1.5;
    declare const DXF_KNOT_TOLERANCE = "0.0000001";
    declare const DXF_FIXED_COLORS: readonly (readonly [
        number,
        number,
        number
    ])[];
    declare const DXF_SHADES: number[];
    declare const DXF_GRAYS: number[];
    declare const DXF_HUE_STEP_DEGREES = 15;
    declare const DXF_PURE_HUE_LIGHTNESS = 0.5;
    declare const DXF_HUES = 24;
    declare const DXF_PASTEL_SHARE: number;
    declare const DXF_WHITE_OR_BLACK = 7;
    declare const DXF_TRUE_COLOR_RED = 65536;
    declare const DXF_TRUE_COLOR_GREEN = 256;
    declare const DXF_LENS_LENGTH = 50;
    declare const DXF_HEX_RADIX = 16;
    declare const DXF_TURN_SLACK = 1e-9;
    declare const DXF_POINT_CODES: readonly [
        10,
        20,
        30
    ];
    declare const DXF_OTHER_POINT_CODES: readonly [
        11,
        21,
        31
    ];
    declare const DXF_EXTRUSION_CODES: readonly [
        210,
        220,
        230
    ];
    declare const DXF_VIEW_CENTER_CODES: readonly [
        12,
        22,
        32
    ];
    declare const DXF_SNAP_BASE_CODES: readonly [
        13,
        23,
        33
    ];
    declare const DXF_SNAP_SPACING_CODES: readonly [
        14,
        24,
        34
    ];
    declare const DXF_GRID_SPACING_CODES: readonly [
        15,
        25,
        35
    ];
    declare const DXF_VIEW_DIRECTION_CODES: readonly [
        16,
        26,
        36
    ];
    declare const DXF_VIEW_TARGET_CODES: readonly [
        17,
        27,
        37
    ];
    declare const DXF_CLOSED_FLAG = 1;
    declare const DXF_RATIONAL_FLAG = 4;
    declare const DXF_POLYLINE_3D_FLAG = 8;
    declare const DXF_MAX_NAME_LENGTH = 255;
    declare const DXF_LINE_WEIGHTS: number[];
    declare const DXF_LINE_WEIGHTS_PER_MILLIMETRE = 100;
    declare const DXF_TEXT_STYLE = "Standard";
    declare const DXF_CODED_BACKSLASH = "\\U+005C";
    declare const DXF_CHARACTER_CODE_START: RegExp;
    declare const DXF_FIT_JUSTIFICATION = "5";
    declare const DXF_POLYLINE_BOUNDARY = "3";
    declare const DXF_HATCH_NAMES: Readonly<Record<string, string>>;
    declare const DXF_HATCH_NATIVE_ANGLE = 45;
    declare const DXF_HATCH_NATIVE_SPACING: Readonly<Record<DxfMeasurement, Readonly<Record<string, number>>>>;
    declare const bytesOfData: (data: unknown) => Uint8Array | undefined;
    declare const GLB_MAGIC = 1179937895;
    declare const GLB_VERSION = 2;
    declare const GLB_HEADER_SIZE = 12;
    declare const GLB_VERSION_AT = 4;
    declare const GLB_LENGTH_AT = 8;
    declare const GLB_CHUNK_TYPE_AT = 4;
    declare const GLB_CHUNK_HEADER_SIZE = 8;
    declare const GLB_JSON_CHUNK = 1313821514;
    declare const GLB_ALIGNMENT = 4;
    declare const GLB_JSON_PADDING = 32;
    declare const GLB_SCALE_NODE_NAME = "unit scale";
    declare function glbWithRootScale(glb: Uint8Array, scale: number): Uint8Array;
    declare function pointOnGround(x: number, y: number, coordinateSystem: Base.coordinateSystemEnum | undefined): Base.Point3;
    declare const GZIP_MAGIC_FIRST = 31;
    declare const GZIP_MAGIC_SECOND = 139;
    declare const GZIP_DEFLATE_METHOD = 8;
    declare const GZIP_HEADER_SIZE = 10;
    declare const GZIP_TRAILER_SIZE = 8;
    declare const GZIP_FLAGS_AT = 3;
    declare const GZIP_METHOD_AT = 2;
    declare const GZIP_HEADER_CRC_FLAG = 2;
    declare const GZIP_EXTRA_FLAG = 4;
    declare const GZIP_NAME_FLAG = 8;
    declare const GZIP_COMMENT_FLAG = 16;
    declare function isGzip(bytes: Uint8Array): boolean;
    declare function gunzipped(bytes: Uint8Array, limit?: number): Uint8Array;
    declare const MAX_CODE_BITS = 15;
    declare const SYMBOL_SHIFT = 4;
    declare const LENGTH_MASK = 15;
    declare const BYTE_BITS = 8;
    declare const REFILL_BELOW = 24;
    declare const STORED_BLOCK = 0;
    declare const FIXED_BLOCK = 1;
    declare const DYNAMIC_BLOCK = 2;
    declare const BLOCK_TYPE_BITS = 2;
    declare const END_OF_BLOCK = 256;
    declare const FIRST_LENGTH_SYMBOL = 257;
    declare const LITERAL_LENGTH_SYMBOLS = 288;
    declare const DISTANCE_SYMBOLS = 32;
    declare const FIXED_LITERAL_BITS: readonly [
        8,
        9,
        7,
        8
    ];
    declare const FIXED_LITERAL_ENDS: readonly [
        144,
        256,
        280,
        288
    ];
    declare const FIXED_DISTANCE_BITS = 5;
    declare const STORED_HEADER_BYTES = 4;
    declare const UINT16_MASK = 65535;
    declare const HLIT_BITS = 5;
    declare const HDIST_BITS = 5;
    declare const HCLEN_BITS = 4;
    declare const HLIT_BASE = 257;
    declare const HDIST_BASE = 1;
    declare const HCLEN_BASE = 4;
    declare const CODE_LENGTH_BITS = 3;
    declare const CODE_LENGTH_SYMBOLS = 19;
    declare const REPEAT_PREVIOUS = 16;
    declare const REPEAT_ZERO_SHORT = 17;
    declare const REPEAT_PREVIOUS_BITS = 2;
    declare const REPEAT_PREVIOUS_BASE = 3;
    declare const REPEAT_ZERO_SHORT_BITS = 3;
    declare const REPEAT_ZERO_SHORT_BASE = 3;
    declare const REPEAT_ZERO_LONG_BITS = 7;
    declare const REPEAT_ZERO_LONG_BASE = 11;
    declare const INITIAL_OUTPUT: number;
    declare const MOST_DEFLATE_RATIO = 1032;
    declare const MOST_INFLATED_BYTES = 1073741824;
    declare const CODE_LENGTH_ORDER: Uint8Array<ArrayBuffer>;
    declare const LENGTH_BASE: Uint16Array<ArrayBuffer>;
    declare const LENGTH_EXTRA: Uint8Array<ArrayBuffer>;
    declare const DISTANCE_BASE: Uint16Array<ArrayBuffer>;
    declare const DISTANCE_EXTRA: Uint8Array<ArrayBuffer>;
    declare const STORED_LENGTH_BYTES = 2;
    declare function huffmanTable(lengths: ArrayLike<number>): HuffmanTable;
    declare function inflateRaw(data: Uint8Array, expectedSize?: number, limit?: number): Uint8Array;
    declare function meshMatrixInFile(coordinateSystem: Base.coordinateSystemEnum.leftHanded, zUp: boolean): Base.TransformMatrix;
    declare function meshMatrixInFile(coordinateSystem: Base.coordinateSystemEnum, zUp: true): Base.TransformMatrix;
    declare function meshMatrixInFile(coordinateSystem: Base.coordinateSystemEnum, zUp: boolean): Base.TransformMatrix | undefined;
    declare function meshMatrixInModel(coordinateSystem: Base.coordinateSystemEnum.leftHanded, zUp: boolean): Base.TransformMatrix;
    declare function meshMatrixInModel(coordinateSystem: Base.coordinateSystemEnum, zUp: true): Base.TransformMatrix;
    declare function meshMatrixInModel(coordinateSystem: Base.coordinateSystemEnum, zUp: boolean): Base.TransformMatrix | undefined;
    declare function stlAxesInFile(coordinateSystem: Base.coordinateSystemEnum, zUp: boolean): StlAxes;
    declare function stlAxesInModel(coordinateSystem: Base.coordinateSystemEnum, zUp: boolean): StlAxes;
    type StlAxis = readonly [
        source: 0 | 1 | 2,
        negated: boolean
    ];
    interface StlAxes {
        readonly x: StlAxis;
        readonly y: StlAxis;
        readonly z: StlAxis;
        readonly mirrors: boolean;
    }
    declare const BINARY_HEADER_BYTES = 80;
    declare const BINARY_COUNT_BYTES = 4;
    declare const BINARY_TRIANGLE_BYTES = 50;
    declare const BINARY_POINT_BYTES = 12;
    declare const BINARY_NUMBER_BYTES = 4;
    declare const COMPONENTS_OF_A_POINT = 3;
    declare const POINTS_OF_A_FACET = 4;
    declare const SECOND_VERTEX_SLOT = 2;
    declare const THIRD_VERTEX_SLOT = 3;
    declare const CORNERS_OF_A_TRIANGLE = 3;
    declare const NUMBERS_OF_A_TRIANGLE = 9;
    declare function stlOfTriangles(parts: readonly ArrayLike<number>[]): Uint8Array<ArrayBuffer>;
    declare function stlWithAxes(bytes: Uint8Array, axes: StlAxes): Uint8Array<ArrayBuffer>;
    interface CssDeclaration {
        property: string;
        value: string;
        important: boolean;
    }
    type AttributeOperator = "" | "=" | "~=" | "|=" | "^=" | "$=" | "*=";
    type Combinator = "descendant" | "child";
    interface AttributeTest {
        name: string;
        operator: AttributeOperator;
        value: string;
    }
    interface CompoundSelector {
        tag?: string;
        id?: string;
        classes: string[];
        attributes: AttributeTest[];
    }
    interface ComplexSelector {
        compounds: CompoundSelector[];
        combinators: Combinator[];
    }
    interface CssRule {
        selector: ComplexSelector;
        specificity: number;
        order: number;
        declarations: CssDeclaration[];
    }
    interface Stylesheet {
        rules: CssRule[];
        unsupported: string[];
    }
    interface CssMatch {
        declaration: CssDeclaration;
        specificity: number;
        order: number;
    }
    type CssMatches = Map<XmlNode, CssMatch[]>;
    interface CssMatching {
        matches: CssMatches;
        exhausted: boolean;
    }
    declare function parseDeclarations(text: string | undefined): CssDeclaration[];
    declare function parseStylesheets(texts: string[], properties: ReadonlySet<string>): Stylesheet;
    declare function matchStylesheet(root: XmlNode, sheet: Stylesheet, budget: WorkBudget): CssMatching;
    declare const lineTypeOfDashes: (dashes: readonly number[], patternUnit: () => number | undefined) => Inputs.IO.lineTypeEnum | undefined;
    type ViewBox = [
        number,
        number,
        number,
        number
    ];
    interface DocumentFrame {
        viewBox?: ViewBox;
        width?: number;
        height?: number;
        pageTransform: AffineMatrix2;
        pageInverse: AffineMatrix2;
        contentViewport: ViewportSize;
        millimetresPerUserUnit: number;
    }
    type AxisAlignment = "min" | "mid" | "max";
    interface AspectRatio {
        stretch: boolean;
        x: AxisAlignment;
        y: AxisAlignment;
        slice: boolean;
    }
    declare function parseViewBox(text: string | undefined): ViewBox | undefined;
    declare function parseAspectRatio(preserveAspectRatio: string | undefined): AspectRatio;
    declare function fittedViewBox(box: ViewBox, width: number, height: number, aspect: AspectRatio): AffineMatrix2;
    declare function viewBoxTransform(box: ViewBox, width: number, height: number, preserveAspectRatio: string | undefined): AffineMatrix2;
    declare function documentFrame(root: XmlNode): DocumentFrame;
    declare function remembered<K, V>(known: Map<K, V>, key: K, read: (key: K) => V): V;
    interface NormalizeOptions {
        unit?: `${Base.unitOfLengthEnum}` | undefined;
    }
    declare function normalizeSvg(svg: string, options?: NormalizeOptions): SvgScene;
    interface ViewportSize {
        width: number;
        height: number;
    }
    type LengthAxis = "x" | "y" | "other";
    interface SvgLength {
        value: number;
        unit: string;
    }
    declare const NO_VIEWPORT: ViewportSize;
    declare function millimetresPerPixel(): number;
    declare function percentReference(viewport: ViewportSize, axis: LengthAxis): number;
    declare function readLength(text: string): SvgLength | undefined;
    declare function pixelsOf(length: SvgLength, viewport: ViewportSize, axis: LengthAxis): number;
    declare function lengthInPixels(text: string | undefined, viewport: ViewportSize, axis: LengthAxis): number | undefined;
    declare const ARGUMENTS_PER_PATH_COMMAND: ReadonlyMap<string, number>;
    declare const ARC_COMMAND = "a";
    declare const MOVE_COMMAND = "m";
    declare const ARC_FLAG_ARGUMENTS: ReadonlySet<number>;
    declare const CUBIC_END_ARGUMENT = 4;
    declare const ARC_END_ARGUMENT = 5;
    declare const QUADRATIC_TO_CUBIC_SHARE: number;
    declare const QUARTER_TURN: number;
    type Point2 = Inputs.Base.Point2;
    type Read = readonly [
        number,
        number
    ];
    declare const svgNumberAt: (text: string, at: number) => Read | undefined;
    declare const scanSvgNumbers: (text: string | undefined) => ScannedSvgNumbers;
    declare const parseSvgPathData: (d: string) => SvgSubpath[];
    declare const svgSubpathPoints: (subpath: SvgSubpath, perCurve: number, perQuarterTurn: number) => Point2[];
    type Point2 = Inputs.Base.Point2;
    interface SvgLineSegment {
        type: "line";
        to: Point2;
    }
    interface SvgQuadSegment {
        type: "quad";
        c: Point2;
        to: Point2;
    }
    interface SvgCubicSegment {
        type: "cubic";
        c1: Point2;
        c2: Point2;
        to: Point2;
    }
    interface SvgArcSegment extends EllipseArc2 {
        type: "arc";
        to: Point2;
    }
    type SvgSegment = SvgLineSegment | SvgQuadSegment | SvgCubicSegment | SvgArcSegment;
    interface SvgSubpath {
        start: Point2;
        segments: SvgSegment[];
        closed: boolean;
    }
    interface ScannedSvgNumbers {
        numbers: number[];
        malformed: boolean;
    }
    declare const PIXELS_PER_INCH = 96;
    declare const POINTS_PER_INCH = 72;
    declare const PICAS_PER_INCH = 6;
    declare const FONT_SIZE_PIXELS = 16;
    declare const EX_PER_EM = 0.5;
    declare const PERCENT = 100;
    declare const COLOR_PARTS_WITH_ALPHA = 4;
    declare const MAX_XML_NESTING = 256;
    declare const ENTITY_EXPANSION_FLOOR = 65536;
    declare const ENTITY_EXPANSION_PER_INPUT_CHARACTER = 8;
    declare const ENTITY_EXPANSION_CEILING = 134217728;
    declare const LAST_CODE_POINT = 1114111;
    declare const REPLACEMENT_CHARACTER = "\uFFFD";
    declare const MAX_WALK_DEPTH = 512;
    declare const MAX_USE_DEPTH = 16;
    declare const MAX_VISITED_ELEMENTS = 500000;
    declare const SEGMENTS_PER_INPUT_CHARACTER = 2;
    declare const SEGMENT_FLOOR = 25000;
    declare const SEGMENT_CEILING = 120000;
    declare const MAX_LISTED_SELECTORS = 5;
    declare const MAX_LISTED_TAGS = 5;
    declare const MAX_DASH_VALUES = 64;
    declare const MAX_AT_RULE_NESTING = 32;
    declare const SELECTOR_MATCH_STEPS_PER_INPUT_CHARACTER = 64;
    declare const SELECTOR_MATCH_STEP_FLOOR = 2000000;
    declare const SELECTOR_MATCH_STEP_CEILING = 64000000;
    declare const STEPS_PER_ANCESTOR_TABLE = 8;
    declare const STEPS_PER_MATCHED_DECLARATION = 8;
    declare const SPECIFICITY_ID = 1000000;
    declare const SPECIFICITY_CLASS = 1000;
    declare const SPECIFICITY_TYPE = 1;
    declare const MATRIX_ARGUMENTS = 6;
    declare const ROTATE_ABOUT_POINT_ARGUMENTS = 3;
    declare const HEX_RADIX = 16;
    declare const DECIMAL_RADIX = 10;
    declare const FULL_TURN: number;
    declare const SAME_CONIC_SHARE = 0.000001;
    declare const NUMBER_PRECISION_SLACK = 0.00001;
    declare const LEAST_ARC_SWEEP = 1e-9;
    declare const POINT_NOISE_SHARE = 1e-12;
    declare const DASH_MATCH_SHARE = 0.001;
    declare const LAYER_STAND_IN = "_";
    declare const UNREAD_PAINT = "#000000";
    declare const HIGH_SURROGATE_AT_END: RegExp;
    interface SvgReadingOptions {
        readonly unit: Inputs.Base.unitOfLengthEnum | undefined;
        readonly includeInvisible: boolean;
    }
    declare const readSvgDrawing: (svg: string, options: SvgReadingOptions) => Inputs.IO.SvgDrawingDto;
    interface SvgStyle {
        fill?: string;
        stroke?: string;
        strokeWidth?: number;
        strokeDashArray?: number[];
        opacity?: number;
        fillOpacity?: number;
        strokeOpacity?: number;
        fillRule?: "nonzero" | "evenodd";
        hidden?: boolean;
    }
    interface SvgElement {
        tag: string;
        id?: string;
        className?: string;
        layer?: string;
        style: SvgStyle;
        subpaths: SvgSubpath[];
    }
    interface SvgScene {
        elements: SvgElement[];
        viewBox?: [
            number,
            number,
            number,
            number
        ];
        width?: number;
        height?: number;
        millimetresPerUserUnit?: number;
        warnings: string[];
    }
    type LengthOf = (name: string, axis: LengthAxis) => number | undefined;
    declare function lengthsIn(attrs: XmlAttributes, viewport: ViewportSize): LengthOf;
    declare function shapeToSubpaths(tag: string, attrs: XmlAttributes, lengthOf?: LengthOf): SvgSubpath[];
    type Point2 = Inputs.Base.Point2;
    interface SvgLineMove {
        readonly kind: "L";
        readonly to: Point2;
    }
    interface SvgArcMove {
        readonly kind: "A";
        readonly radiusX: number;
        readonly radiusY: number;
        readonly rotation: number;
        readonly large: boolean;
        readonly counterclockwise: boolean;
        readonly to: Point2;
    }
    interface SvgQuadraticMove {
        readonly kind: "Q";
        readonly control: Point2;
        readonly to: Point2;
    }
    interface SvgCubicMove {
        readonly kind: "C";
        readonly control1: Point2;
        readonly control2: Point2;
        readonly to: Point2;
    }
    type SvgMove = SvgLineMove | SvgArcMove | SvgQuadraticMove | SvgCubicMove;
    interface SvgStroke {
        readonly start: Point2;
        readonly moves: readonly SvgMove[];
        readonly closed: boolean;
    }
    declare const strokeOf: (segment: DrawingSegment, tolerance: number, budget?: WorkBudget, cubicsOnly?: boolean) => SvgStroke;
    declare const reversedStroke: (stroke: SvgStroke) => SvgStroke;
    declare const strokeEnd: (stroke: SvgStroke) => Point2;
    type StyleProps = Record<string, string>;
    interface StyleState {
        props: StyleProps;
        opacity: number;
        opacitySet: boolean;
        displayNone: boolean;
    }
    interface StyleReadings {
        opacity: (text: string | undefined) => number | undefined;
        length: (text: string | undefined) => SvgLength | undefined;
        dashes: (text: string | undefined) => readonly SvgLength[] | undefined;
        paintsNothing: (paint: string) => boolean;
    }
    declare const STYLE_PROPERTIES: ReadonlySet<string>;
    declare const INITIAL_STYLE: StyleState;
    declare const isKeyword: (value: string | undefined, keyword: string) => boolean;
    declare function specifiedValues(node: XmlNode, css: CssMatches): StyleProps;
    declare function parseOpacity(value: string): number | undefined;
    declare function computeStyle(specified: StyleProps, parent: StyleState, readings: StyleReadings): StyleState;
    declare function toSvgStyle(state: StyleState, viewport: ViewportSize, strokeScale: number, readings: StyleReadings): SvgStyle;
    declare function styleReadings(): StyleReadings;
    declare function fillsArea(style: SvgStyle, readings?: StyleReadings): boolean;
    interface ParsedTransform {
        matrix: AffineMatrix2;
        malformed: boolean;
    }
    declare function parseTransformList(value: string | undefined | null): ParsedTransform;
    declare function parseTransform(value: string | undefined | null): AffineMatrix2;
    declare function transformSegment(m: AffineMatrix2, seg: SvgSegment): SvgSegment;
    declare function transformSubpath(m: AffineMatrix2, sp: SvgSubpath): SvgSubpath;
    interface SvgDocumentOptions {
        readonly unit: string | undefined;
        readonly strokeWidth: number | undefined;
        readonly margin: number | undefined;
        readonly lineTypeScale: number | undefined;
        readonly tolerance: number;
        readonly property: string;
    }
    interface SvgPathOptions {
        readonly flipY: boolean;
        readonly cubicsOnly: boolean;
        readonly tolerance: number;
        readonly property: string;
    }
    declare const svgNumber: (value: number) => string;
    declare const pathDataOf: (path: DrawingPath, options: SvgPathOptions) => string;
    declare const svgDocumentOf: (parts: readonly DrawingPart[], options: SvgDocumentOptions) => string;
    type XmlAttributes = Record<string, string>;
    interface XmlNode {
        tag: string;
        prefix: string;
        namespace?: string;
        attrs: XmlAttributes;
        attrNamespaces?: XmlAttributes;
        children: XmlNode[];
        text?: string;
    }
    declare function parseXml(input: string): XmlNode | undefined;
    declare const QUADRATIC_DEGREE = 2;
    declare const CUBIC_DEGREE = 3;
    declare const SVG_ARC_PIECE: number;
    declare const EDGE_ON_SHARE = 1e-12;
    declare const SVG_DECIMALS = 6;
    declare const TRAILING_FRACTION_ZEROS: RegExp;
    declare const LEAST_VIEW_SPAN: number;
    declare const STROKE_SHARE: number;
    declare const MARGIN_SHARE: number;
    declare const SVG_UNITS: Readonly<Record<string, readonly [
        string,
        number
    ]>>;
    declare const ID_UNSAFE: RegExp;
    declare const PATH_COLOR = "#000000";
    declare const PATTERN_ID_RADIX = 16;
    declare const PATTERN_ID_DIGITS = 8;
    declare class WorkBudget {
        readonly capacity: number;
        private used;
        constructor(capacity: number);
        static forInput(inputSize: number, perUnit: number, floor: number, ceiling?: number): WorkBudget;
        get spent(): number;
        get remaining(): number;
        get exhausted(): boolean;
        spend(units: number): boolean;
        affords(units: number): boolean;
    }
    declare const CRC32_POLYNOMIAL = 3988292384;
    declare const CRC32_ALL_ONES = 4294967295;
    declare const BYTE_MASK = 255;
    declare const BYTE_BITS = 8;
    declare const BYTE_VALUES = 256;
    declare const LOCAL_HEADER_SIGNATURE = 67324752;
    declare const CENTRAL_HEADER_SIGNATURE = 33639248;
    declare const END_OF_CENTRAL_SIGNATURE = 101010256;
    declare const END_OF_CENTRAL_SIZE = 22;
    declare const LONGEST_ARCHIVE_COMMENT = 65535;
    declare const ZIP64_COUNT = 65535;
    declare const ZIP64_SIZE = 4294967295;
    declare const END_ENTRY_COUNT = 10;
    declare const END_DIRECTORY_SIZE = 12;
    declare const END_DIRECTORY_OFFSET = 16;
    declare const CENTRAL_FLAGS = 8;
    declare const CENTRAL_METHOD = 10;
    declare const CENTRAL_CRC32 = 16;
    declare const CENTRAL_COMPRESSED_SIZE = 20;
    declare const CENTRAL_SIZE = 24;
    declare const CENTRAL_NAME_LENGTH = 28;
    declare const CENTRAL_EXTRA_LENGTH = 30;
    declare const CENTRAL_COMMENT_LENGTH = 32;
    declare const CENTRAL_LOCAL_OFFSET = 42;
    declare const CENTRAL_HEADER_SIZE = 46;
    declare const LOCAL_NAME_LENGTH = 26;
    declare const LOCAL_EXTRA_LENGTH = 28;
    declare const LOCAL_HEADER_SIZE = 30;
    declare const ENCRYPTED_FLAG = 1;
    declare const UTF8_NAME_FLAG = 2048;
    declare const STORED_METHOD = 0;
    declare const DEFLATED_METHOD = 8;
    declare const UINT16_BYTES = 2;
    declare const UINT32_BYTES = 4;
    declare const ZIP_VERSION = 20;
    declare const DOS_EPOCH_YEAR = 1980;
    declare const DOS_YEAR_SHIFT = 9;
    declare const DOS_MONTH_SHIFT = 5;
    declare const DOS_HOUR_SHIFT = 11;
    declare const DOS_MINUTE_SHIFT = 5;
    declare const DOS_SECONDS_PER_UNIT = 2;
    declare const ZIP_MIME_TYPE = "application/zip";
    declare function isZip(bytes: Uint8Array): boolean;
    declare function zipEntries(bytes: Uint8Array): ZipEntry[];
    declare function zipEntryData(bytes: Uint8Array, entry: ZipEntry, limit?: number): Uint8Array;
    declare function dosDateTime(moment: Date): DosDateTime;
    declare function zipStoredParts<T>(records: readonly ZipStoredRecord<T>[], modified?: Date): (Uint8Array<ArrayBuffer> | T)[];
    declare function zipStored(files: readonly ZipFile[], modified?: Date): Uint8Array<ArrayBuffer>;
    declare function zipStoredBlob(files: readonly ZipFile[], modified?: Date): Blob;
    type AffineMatrix2 = readonly [
        number,
        number,
        number,
        number,
        number,
        number
    ];
    declare const AFFINE_IDENTITY2: AffineMatrix2;
    declare const affineProduct2: (first: AffineMatrix2, second: AffineMatrix2) => AffineMatrix2;
    declare const affinePoint2: (matrix: AffineMatrix2, point: Base.Point2) => Base.Point2;
    declare const affineTranslation2: (x: number, y: number) => AffineMatrix2;
    declare const affineScaling2: (x: number, y: number) => AffineMatrix2;
    declare const affineAreaScale2: (matrix: AffineMatrix2) => number;
    type Point2 = Inputs.Base.Point2;
    type Point3 = Inputs.Base.Point3;
    declare const arcThroughThreePoints: (start: Point3, middle: Point3, end: Point3) => ThreePointArc | undefined;
    declare const pointsOnArc: (arc: ThreePointArc, start: Point3, end: Point3, segments: number) => Point3[];
    declare const pointOnCubic2: (from: Point2, control1: Point2, control2: Point2, to: Point2, t: number) => Point2;
    declare const pointOnCubic3: (from: Point3, control1: Point3, control2: Point3, to: Point3, t: number) => Point3;
    type Point2 = Inputs.Base.Point2;
    interface EllipseArc2 {
        center: Point2;
        rx: number;
        ry: number;
        xAxisRotation: number;
        startAngle: number;
        deltaAngle: number;
    }
    declare const ellipseArcOfEndpoints2: (from: Point2, to: Point2, radiusX: number, radiusY: number, xAxisRotation: number, largeArc: boolean, sweep: boolean) => EllipseArc2 | undefined;
    declare const affineEllipseArc2: (matrix: AffineMatrix2, arc: EllipseArc2) => EllipseArc2;
    type Vec3 = Inputs.Base.Vector3;
    declare const PARALLEL_SINE = 1e-9;
    interface FrameAxes {
        readonly origin: Vec3;
        readonly x: Vec3;
        readonly y: Vec3;
        readonly z: Vec3;
    }
    declare const isTriple: (value: unknown) => value is Vec3;
    declare const isFrameShaped: (value: unknown) => value is Inputs.Base.Frame;
    declare const unitOf: (vector: Vec3) => Vec3 | undefined;
    declare const squareFrame: (origin: Vec3, normal: Vec3, direction: Vec3) => FrameAxes | "normal" | "direction";
    declare const axesAlong: (origin: Vec3, normal: Vec3) => FrameAxes | undefined;
    declare const WORLD_AXES: FrameAxes;
    declare const vectorToWorld: (axes: FrameAxes, vector: Vec3) => Vec3;
    declare const pointToWorld: (axes: FrameAxes, point: Vec3) => Vec3;
    declare const vectorToLocal: (axes: FrameAxes, vector: Vec3) => Vec3;
    declare const pointToLocal: (axes: FrameAxes, point: Vec3) => Vec3;
    declare const composeAxes: (parent: FrameAxes, child: FrameAxes) => FrameAxes;
    declare const relativeAxes: (parent: FrameAxes, child: FrameAxes) => FrameAxes;
    declare const axesToMatrix: (axes: FrameAxes) => Inputs.Base.TransformMatrix;
    declare const MILLIMETRES_PER_UNIT: Readonly<Record<UnitOfLength, number>>;
    declare const CONVERTED_PLACES = 9;
    declare const TABLE_PLACES: Readonly<Record<UnitOfLength, number>>;
    declare const checkedUnitOfLength: (unit: unknown, property: string) => UnitOfLength;
    declare const millimetresPerUnitOf: (unit: UnitOfLength) => number;
    declare const lengthConverted: (value: number, from: UnitOfLength, to: UnitOfLength) => number;
    declare const snappedLength: (value: number, from: UnitOfLength, to: UnitOfLength) => number;
    declare const tableLength: (value: number, from: UnitOfLength, table: UnitOfLength) => number;
    declare function lengthsConverted<T extends Readonly<Record<K, number>>, K extends keyof T>(record: T, fields: readonly K[], from: UnitOfLength, to: UnitOfLength): T;
    declare function filledLoopTriangles(positions: ArrayLike<number>, loops: readonly (readonly number[])[], rule: FillRule2): number[];
    declare const RIGID_TOLERANCE = 1e-7;
    declare const LINEAR_COLUMN_STARTS: readonly [
        0,
        4,
        8
    ];
    declare const MATRIX_COLUMN = 4;
    declare const TRANSLATION_START = 12;
    declare const W_AXIS = 3;
    declare const POSITION_SIZE = 3;
    declare const IDENTITY_MATRIX: Inputs.Base.TransformMatrix;
    type Vec3 = Inputs.Base.Vector3;
    declare const isTransformMatrix: (value: unknown) => value is Inputs.Base.TransformMatrix;
    declare const movedCoordinate: (matrix: readonly number[], x: number, y: number, z: number, axis: number) => number;
    declare const movedPoint: (matrix: readonly number[], point: readonly number[]) => Inputs.Base.Point3;
    declare const turnedVector: (matrix: readonly number[], vector: readonly number[]) => Inputs.Base.Vector3;
    declare const movedPositions: (matrix: readonly number[], positions: ArrayLike<number>) => Float64Array;
    declare const followedBy: (first: readonly number[], second: readonly number[]) => Inputs.Base.TransformMatrix;
    declare const rigidInverse: (matrix: readonly number[]) => Inputs.Base.TransformMatrix;
    declare const linearDeterminant: (matrix: readonly number[]) => number;
    declare const isRigidMatrix: (matrix: readonly number[], tolerance?: number) => boolean;
    declare const composed: (matrices: readonly (readonly number[])[]) => Inputs.Base.TransformMatrix;
    declare const symmetricEigen: (matrix: readonly (readonly number[])[]) => {
        value: number;
        vector: Vec3;
    }[];
    type Vec3 = Inputs.Base.Vector3;
    type Point3 = Inputs.Base.Point3;
    declare const pathLength3: (points: readonly Point3[]) => number;
    declare const pathTangents: (points: readonly Point3[], start?: Vec3, end?: Vec3) => Vec3[];
    declare const transportedAxes: (points: readonly Point3[], tangents: readonly Vec3[], first: Vec3) => Vec3[];
    declare const sweepMatrices: (points: readonly Point3[], tangents: readonly Vec3[], xAxes: readonly Vec3[]) => Inputs.Base.TransformMatrix[];
    declare const roundedPath3: (points: readonly Point3[], radius: number, segmentsFor: (sweep: number) => number) => Point3[];
    declare const NESTING_BOX_MARGIN = 0.01;
    declare const INTERIOR_SCANLINES: number[];
    declare const COINCIDENT_AREA_SHARE = 1e-9;
    declare const SWEEP_CANDIDATES_PER_PAIR = 1000;
    declare const SWEEP_STEPS_PER_BOX = 20;
    declare const SWEEP_STEPS_PER_CANDIDATE = 2;
    type Point2 = Inputs.Base.Point2;
    type FillRule2 = "nonzero" | "evenOdd";
    interface Box2 {
        min: Point2;
        max: Point2;
    }
    interface NestingOutline2 {
        points: Point2[];
        area: number;
        box: Box2;
        inner?: Point2;
    }
    interface FilledRegion2 {
        outer: number;
        holes: number[];
    }
    declare const boxOf2: (points: readonly Point2[]) => Box2;
    declare const boxesOverlap2: (a: Box2, b: Box2) => boolean;
    declare const interiorPoint2: (points: readonly Point2[], box?: Box2) => Point2 | undefined;
    declare const nestingOutlineOf2: (points: Point2[]) => NestingOutline2;
    declare function overlappingBoxPairs2(boxes: readonly Box2[]): [
        number,
        number
    ][];
    declare function overlappingBoxPairs2(boxes: readonly Box2[], most: number, budget?: WorkBudget): [
        number,
        number
    ][] | undefined;
    declare const segmentsCross2: (p1: Point2, p2: Point2, q1: Point2, q2: Point2) => boolean;
    declare function outlinesCross2(outlines: readonly NestingOutline2[], pairs: readonly (readonly [
        number,
        number
    ])[]): boolean;
    declare function outlinesCross2(outlines: readonly NestingOutline2[], pairs: readonly (readonly [
        number,
        number
    ])[], budget: WorkBudget): boolean | undefined;
    declare function nestedOutlines2(outlines: readonly NestingOutline2[], pairs: readonly (readonly [
        number,
        number
    ])[]): number[][];
    declare function nestedOutlines2(outlines: readonly NestingOutline2[], pairs: readonly (readonly [
        number,
        number
    ])[], budget: WorkBudget): number[][] | undefined;
    declare const filledRegions2: (outlines: readonly NestingOutline2[], ancestors: readonly (readonly number[])[], rule: FillRule2) => FilledRegion2[];
    type Point2 = Inputs.Base.Point2;
    declare const signedArea2: (points: readonly Point2[]) => number;
    declare const wound2: (points: readonly Point2[], counterClockwise: boolean) => Point2[];
    declare const isInsidePolygon2: (point: Point2, outline: readonly Point2[]) => boolean;
    declare const clippedByLine2: (points: readonly Point2[], point: Point2, direction: Inputs.Base.Vector2, keepLeft: boolean) => Point2[];
    declare const perimeter2: (points: readonly Point2[]) => number;
    declare const roundedCorners2: (points: readonly Point2[], radii: readonly number[], segmentsFor: (sweep: number) => number) => Point2[];
    declare const GIMBAL_SINE: number;
    declare const QUARTER_TURN_DEGREES = 90;
    declare const QUATERNION_LENGTH = 4;
    type Quaternion = Inputs.Base.Quaternion;
    type Vec3 = Inputs.Base.Vector3;
    declare const isQuaternion: (value: unknown) => value is Quaternion;
    declare const unitQuaternion: (quaternion: Quaternion) => Quaternion | undefined;
    declare const quaternionAbout: (unitAxis: Vec3, degrees: number) => Quaternion;
    declare const quaternionProduct: (a: Quaternion, b: Quaternion) => Quaternion;
    declare const quaternionOfDegrees: (angles: Vec3) => Quaternion;
    declare const quaternionTurned: (unit: Quaternion, vector: Vec3) => Vec3;
    declare const degreesOfQuaternion: (unit: Quaternion) => Vec3;
    declare const quaternionOfAxes: ({ x, y, z }: Pick<FrameAxes, "x" | "y" | "z">) => Quaternion;
    declare const quaternionMatrix: ([x, y, z, w]: Quaternion) => Inputs.Base.TransformMatrix;
    declare const NICE_MANTISSAS: readonly [
        1,
        2,
        5
    ];
    declare const smoothstep: (value: number) => number;
    declare const roundedTo: (value: number, places: number) => number;
    declare const roundedToMillionths: (value: number) => number;
    declare const fractionOf: (value: number) => number;
    declare const radiansOf: (degrees: number) => number;
    declare const degreesOf: (radians: number) => number;
    declare const angleOfCosine: (cosine: number) => number;
    declare const interpolated: (start: number, end: number, share: number) => number;
    declare function shortestAngle(from: number, to: number, fullTurn: number): number;
    declare function niceStep(value: number, direction: `${Inputs.Math.niceStepDirectionEnum}`): number;
    declare function fractionText(value: number, denominator: number): string;
    declare function newellNormal(positions: ArrayLike<number>, loop: readonly number[]): [
        number,
        number,
        number
    ];
    declare function triangulateFace(positions: ArrayLike<number>, loops: readonly (readonly number[])[]): number[];
    declare const uniqueVectors: (vectors: readonly number[][], tolerance: number) => UniqueVectors;
    type Vec2 = Inputs.Base.Vector2;
    type Vec3 = Inputs.Base.Vector3;
    declare const add2: (a: Vec2, b: Vec2) => Vec2;
    declare const subtract2: (a: Vec2, b: Vec2) => Vec2;
    declare const scale2: (a: Vec2, factor: number) => Vec2;
    declare const dot2: (a: Vec2, b: Vec2) => number;
    declare const cross2: (a: Vec2, b: Vec2) => number;
    declare const length2: (a: Vec2) => number;
    declare const distance2: (a: Vec2, b: Vec2) => number;
    declare const leftOf2: (a: Vec2) => Vec2;
    declare const between2: (a: Vec2, b: Vec2, share: number) => Vec2;
    declare const polar2: (radius: number, angle: number) => Vec2;
    declare const rotated2: (a: Vec2, angle: number) => Vec2;
    declare const unit2Of: (a: Vec2) => Vec2 | undefined;
    declare const unitVectorOf: (vector: readonly number[]) => number[] | undefined;
    declare const add3: (a: Vec3, b: Vec3) => Vec3;
    declare const subtract3: (a: Vec3, b: Vec3) => Vec3;
    declare const scale3: (a: Vec3, factor: number) => Vec3;
    declare const dot3: (a: Vec3, b: Vec3) => number;
    declare const cross3: (a: Vec3, b: Vec3) => Vec3;
    declare const length3: (a: Vec3) => number;
    declare const between3: (a: Vec3, b: Vec3, share: number) => Vec3;
    declare const distance3: (a: Vec3, b: Vec3) => number;
    declare const distanceToSegment3: (point: Vec3, start: Vec3, end: Vec3) => number;
    interface ThreePointArc {
        readonly center: Inputs.Base.Point3;
        readonly x: Inputs.Base.Vector3;
        readonly y: Inputs.Base.Vector3;
        readonly radius: number;
        readonly sweep: number;
    }
    interface CreasedMesh {
        readonly positions: Float32Array;
        readonly normals: Float32Array;
        readonly indices: Uint32Array;
    }
    interface MeshArrays {
        readonly positions: number[];
        readonly indices: number[];
    }
    interface HuffmanTable {
        readonly entries: Int32Array;
        readonly bits: number;
    }
    interface ZipFile {
        readonly name: string;
        readonly data: Uint8Array;
    }
    interface ZipStoredRecord<T> {
        readonly name: string;
        readonly size: number;
        readonly crc32: number;
        readonly data: T;
    }
    interface ZipHeaderWriter {
        readonly bytes: Uint8Array<ArrayBuffer>;
        readonly u16: (value: number) => void;
        readonly u32: (value: number) => void;
        readonly raw: (value: Uint8Array) => void;
    }
    interface DosDateTime {
        readonly time: number;
        readonly date: number;
    }
    interface ZipEntry {
        readonly name: string;
        readonly method: number;
        readonly crc32: number;
        readonly compressedSize: number;
        readonly size: number;
        readonly localOffset: number;
        readonly encrypted: boolean;
    }
    interface RefinedSurfaceMesh {
        readonly positions: Inputs.Base.Point3[];
        readonly triangles: number[];
    }
    interface WindingComponents {
        readonly flips: Uint8Array;
        readonly component: Int32Array;
        readonly count: number;
    }
    interface EdgeUses {
        readonly uses: Map<number, number[]>;
        readonly stride: number;
    }
    interface TriangleTree {
        readonly corners: Float64Array;
        readonly boxes: Float64Array;
        readonly starts: Uint32Array;
        readonly counts: Uint32Array;
        readonly lefts: Int32Array;
        readonly rights: Int32Array;
    }
    interface TreeBox {
        readonly min: Inputs.Base.Point3;
        readonly max: Inputs.Base.Point3;
    }
    interface VectorCellRange {
        readonly center: number[];
        readonly lowest: number[];
        readonly highest: number[];
    }
    interface UniqueVectors {
        readonly kept: number[][];
        readonly indexes: number[];
    }
    interface CreasedVertices {
        readonly sources: Uint32Array;
        readonly normals: Float64Array;
        readonly indices: Uint32Array;
    }
    interface RoundedCorner {
        readonly corner: Inputs.Base.Point2;
        readonly radius: number;
        readonly toPrevious: Inputs.Base.Vector2;
        readonly toNext: Inputs.Base.Vector2;
        readonly half: number;
        readonly reach: number;
    }
    interface GltfNode {
        readonly name?: string;
        readonly scale?: readonly number[];
        readonly children?: readonly number[];
    }
    interface GltfScene {
        readonly nodes?: readonly number[];
    }
    interface GltfJson {
        readonly scene?: number;
        readonly scenes?: readonly GltfScene[];
        readonly nodes?: readonly GltfNode[];
    }
    type UnitOfLength = `${Inputs.Base.unitOfLengthEnum}`;
    type StrokePoint = readonly [
        number,
        number
    ];
    interface StrokeGlyph {
        readonly advance: number;
        readonly strokes: readonly (readonly StrokePoint[])[];
    }
    interface StrokeFontMarks {
        readonly height: number;
        readonly above: Readonly<Record<number, readonly (number | undefined)[]>>;
        readonly below: Readonly<Record<number, readonly (number | undefined)[]>>;
    }
    interface StrokeOverlay {
        readonly base: number;
        readonly strokes: readonly (number | undefined)[];
    }
    interface StrokeFontLetters {
        readonly height: number;
        readonly overlaid: Readonly<Record<number, StrokeOverlay>>;
        readonly drawn: Readonly<Record<number, readonly (number | undefined)[]>>;
    }
    interface StrokeComposition {
        readonly base: number;
        readonly above: number | undefined;
        readonly below: number | undefined;
    }
    interface StrokeFontInk {
        readonly lowest: number;
        readonly highest: number;
    }
    interface StrokeFontFacts {
        readonly lowest: number;
        readonly highest: number;
        readonly glyphs: Map<number, StrokeGlyph>;
    }
    declare const signedVolumeOf: (positions: ArrayLike<number>, indices: ArrayLike<number>, start?: number, end?: number) => number;
    declare function computeVertexNormals(positions: ArrayLike<number>, indices: ArrayLike<number>): number[];
    declare const creasedVertices: (positions: ArrayLike<number>, indices: ArrayLike<number>, minSharpAngle: number) => CreasedVertices;
    declare const creasedMesh: (positions: ArrayLike<number>, indices: ArrayLike<number>, minSharpAngle: number) => CreasedMesh;
    declare function windingComponents(indices: ArrayLike<number>, start?: number, end?: number): WindingComponents;
    declare function windingRepairs(positions: ArrayLike<number>, indices: ArrayLike<number>, start?: number, end?: number): Uint8Array;
    declare const ICOSAHEDRON_POINTS: [
        number,
        number,
        number
    ][];
    declare const ICOSAHEDRON_FACES: [
        number,
        number,
        number
    ][];
    declare const icosphere: (detail: number) => MeshArrays;
    declare const frustum: (sides: number, bottomRadius: number, topRadius: number, height: number) => MeshArrays;
    declare const LEAF_TRIANGLES = 8;
    declare const RAY_DIRECTIONS: readonly (readonly [
        number,
        number,
        number
    ])[];
    declare const PARALLEL = 1e-12;
    declare const POINT_SHARE = 1e-12;
    declare const FLAT_SHARE = 1e-28;
    declare const WELD_SHARE = 1e-9;
    declare const PRUNE_SLACK: number;
    declare const TRIANGLE_SIDES = 3;
    type Vec = Inputs.Base.Point3;
    declare function triangleTree(positions: ArrayLike<number>, indices: ArrayLike<number>): TriangleTree;
    declare function closestOnTriangle(p: Vec, a: Vec, b: Vec, c: Vec): Inputs.Base.TrianglePoint3;
    declare function treesWithin(first: TriangleTree, second: TriangleTree, limit: number): boolean;
    declare function pointInTree(tree: TriangleTree, point: Vec): boolean;
    declare function pointOnTree(tree: TriangleTree): Vec | undefined;
    declare function treesNested(first: TriangleTree, second: TriangleTree): boolean;
    declare function pointsOnTree(tree: TriangleTree, most: number): Vec[];
    declare function sharedBoxVolume(a: TreeBox, b: TreeBox): number;
    declare function treeBox(tree: TriangleTree): TreeBox | undefined;
    declare function strokeGlyph(font: VectorFont, code: number): StrokeGlyph;
    declare function strokeFontInk(font: VectorFont): StrokeFontInk;
    declare function strokeTextAdvance(font: VectorFont, text: string): number;
    declare function strokeTextStrokes(font: VectorFont, text: string): StrokePoint[][];
    declare const STROKE_LETTERS: StrokeFontLetters;
    declare const UNKNOWN_GLYPH = 63;
    declare const FIRST_COMPOSED = 128;
    declare const LAST_UNIT = 65535;
    declare const MOST_UNITS = 3;
    declare const SOFT_DOTTED: ReadonlySet<number>;
    declare const SOFT_DOT_FLOOR = 15;
    declare const MARK_GAP = 1.25;
    declare const MARK_RISE = 4;
    declare const LEAST_RISE_SHARE = 0.25;
    declare const FULL_MARK_ADVANCE = 10;
    declare const BASELINE_REACH = 1;
    declare const OGONEK = 808;
    declare const STROKE_MARKS: StrokeFontMarks;
    declare class Drawing {
        private readonly dxfOf;
        private readonly svgOf;
        constructor(dxfOf: () => Dxf, svgOf: () => Svg);
        lineSegment(inputs: Inputs.IO.DrawingLineSegmentDto): Inputs.IO.DrawingLineSegmentDto;
        arcSegment(inputs: Inputs.IO.DrawingArcSegmentDto): Inputs.IO.DrawingArcSegmentDto;
        circleSegment(inputs: Inputs.IO.DrawingCircleSegmentDto): Inputs.IO.DrawingCircleSegmentDto;
        polylineSegment(inputs: Inputs.IO.DrawingPolylineSegmentDto): Inputs.IO.DrawingPolylineSegmentDto;
        splineSegment(inputs: Inputs.IO.DrawingSplineSegmentDto): Inputs.IO.DrawingSplineSegmentDto;
        ellipseSegment(inputs: Inputs.IO.DrawingEllipseSegmentDto): Inputs.IO.DrawingEllipseSegmentDto;
        path(inputs: Inputs.IO.DrawingPathDto): Inputs.IO.DrawingPathDto;
        part(inputs: Inputs.IO.DrawingPartDto): Inputs.IO.DrawingPartDto;
        scaleParts(inputs: Inputs.IO.DrawingScalePartsDto): Inputs.IO.DrawingPartDto[];
        text(inputs: Inputs.IO.DrawingTextDto): Inputs.IO.DrawingTextDto;
        hatch(inputs: Inputs.IO.DrawingHatchDto): Inputs.IO.DrawingHatchDto;
        hatchLines(inputs: Inputs.IO.DrawingHatchDto): Inputs.Base.Segment2[];
        clippedHatchLines(inputs: Inputs.IO.DrawingHatchRegionDto): Inputs.Base.Segment2[];
        hatchOutlines(inputs: Inputs.IO.DrawingHatchRegionDto): Inputs.Base.Point2[][];
        textSize(inputs: Inputs.IO.DrawingTextDto): Inputs.IO.DrawingTextSizeDto;
        textStrokes(inputs: Inputs.IO.DrawingTextDto): Inputs.Base.Point3[][];
        dimensionPicture(inputs: Inputs.IO.DrawingDimensionDto): Inputs.IO.DrawingDimensionPictureDto;
        dimensionExtent(inputs: Inputs.IO.DrawingDimensionDto): Inputs.IO.DrawingExtentDto;
        svgToDxf(inputs: Inputs.IO.SvgToDxfDto): Inputs.IO.SvgToDxfResultDto;
        dxfToSvg(inputs: Inputs.IO.DxfToSvgDto): Inputs.IO.DxfToSvgResultDto;
    }
    declare class Dxf {
        private readonly dxfGenerator;
        lineSegment(inputs: Inputs.IO.DxfLineSegmentDto): Inputs.IO.DxfLineSegmentDto;
        arcSegment(inputs: Inputs.IO.DxfArcSegmentDto): Inputs.IO.DxfArcSegmentDto;
        circleSegment(inputs: Inputs.IO.DxfCircleSegmentDto): Inputs.IO.DxfCircleSegmentDto;
        polylineSegment(inputs: Inputs.IO.DxfPolylineSegmentDto): Inputs.IO.DxfPolylineSegmentDto;
        splineSegment(inputs: Inputs.IO.DxfSplineSegmentDto): Inputs.IO.DxfSplineSegmentDto;
        ellipseSegment(inputs: Inputs.IO.DxfEllipseSegmentDto): Inputs.IO.DxfEllipseSegmentDto;
        path(inputs: Inputs.IO.DxfPathDto): Inputs.IO.DxfPathDto;
        pathsPart(inputs: Inputs.IO.DxfPathsPartDto): Inputs.IO.DxfPathsPartDto;
        dxfCreate(inputs: Inputs.IO.DxfModelDto): string;
        dxfRead(inputs: Inputs.IO.DxfReadDto): Inputs.IO.DxfDrawingDto;
    }
    declare class IoBitByBit {
        drawing: Drawing;
        dxf: Dxf;
        svg: Svg;
        constructor();
    }
    declare class Svg {
        svgCreate(inputs: Inputs.IO.SvgModelDto): string;
        pathData(inputs: Inputs.IO.SvgPathDataDto): string;
        svgRead(inputs: Inputs.IO.SvgReadDto): Inputs.IO.SvgDrawingDto;
    }
    declare class Line {
        private readonly vector;
        private readonly point;
        private readonly geometryHelper;
        constructor(vector: Vector, point: Point, geometryHelper: GeometryHelper);
        getStartPoint(inputs: Inputs.Line.LineDto): Inputs.Base.Point3;
        getEndPoint(inputs: Inputs.Line.LineDto): Inputs.Base.Point3;
        length(inputs: Inputs.Line.LineDto): number;
        distanceToPoint(inputs: Inputs.Line.LinePointDistanceDto): number;
        reverse(inputs: Inputs.Line.LineDto): Inputs.Base.Line3;
        transformLine(inputs: Inputs.Line.TransformLineDto): Inputs.Base.Line3;
        transformsForLines(inputs: Inputs.Line.TransformsLinesDto): Inputs.Base.Line3[];
        create(inputs: Inputs.Line.LinePointsDto): Inputs.Base.Line3;
        createSegment(inputs: Inputs.Line.LinePointsDto): Inputs.Base.Segment3;
        getPointOnLine(inputs: Inputs.Line.PointOnLineDto): Inputs.Base.Point3;
        linesBetweenPoints(inputs: Inputs.Line.PointsLinesDto): Inputs.Base.Line3[];
        linesBetweenStartAndEndPoints(inputs: Inputs.Line.LineStartEndPointsDto): Inputs.Base.Line3[];
        lineToSegment(inputs: Inputs.Line.LineDto): Inputs.Base.Segment3;
        linesToSegments(inputs: Inputs.Line.LinesDto): Inputs.Base.Segment3[];
        segmentToLine(inputs: Inputs.Line.SegmentDto): Inputs.Base.Line3;
        segmentsToLines(inputs: Inputs.Line.SegmentsDto): Inputs.Base.Line3[];
        lineLineIntersection(inputs: Inputs.Line.LineLineIntersectionDto): Inputs.Base.Point3 | undefined;
    }
    declare class Lists {
        getItem<T>(inputs: Inputs.Lists.ListItemDto<T>): T;
        getFirstItem<T>(inputs: Inputs.Lists.ListCloneDto<T>): T;
        getLastItem<T>(inputs: Inputs.Lists.ListCloneDto<T>): T;
        randomGetThreshold<T>(inputs: Inputs.Lists.RandomThresholdDto<T>): T[];
        getSubList<T>(inputs: Inputs.Lists.SubListDto<T>): T[];
        getNthItem<T>(inputs: Inputs.Lists.GetNthItemDto<T>): T[];
        getByPattern<T>(inputs: Inputs.Lists.GetByPatternDto<T>): T[];
        mergeElementsOfLists<T>(inputs: Inputs.Lists.MergeElementsOfLists<T[]>): T[];
        getLongestListLength<T>(inputs: Inputs.Lists.GetLongestListLength<T[]>): number;
        reverse<T>(inputs: Inputs.Lists.ListCloneDto<T>): T[];
        shuffle<T>(inputs: Inputs.Lists.ListCloneDto<T>): T[];
        flipLists<T>(inputs: Inputs.Lists.ListCloneDto<T[]>): T[][];
        groupNth<T>(inputs: Inputs.Lists.GroupListDto<T>): T[][];
        includes<T>(inputs: Inputs.Lists.IncludesDto<T>): boolean;
        findIndex<T>(inputs: Inputs.Lists.IncludesDto<T>): number;
        getListDepth(inputs: Inputs.Lists.ListCloneDto<[
        ]>): number;
        listLength<T>(inputs: Inputs.Lists.ListCloneDto<T>): number;
        addItemAtIndex<T>(inputs: Inputs.Lists.AddItemAtIndexDto<T>): T[];
        addItemAtIndexes<T>(inputs: Inputs.Lists.AddItemAtIndexesDto<T>): T[];
        addItemsAtIndexes<T>(inputs: Inputs.Lists.AddItemsAtIndexesDto<T>): T[];
        removeItemAtIndex<T>(inputs: Inputs.Lists.RemoveItemAtIndexDto<T>): T[];
        removeFirstItem<T>(inputs: Inputs.Lists.ListCloneDto<T>): T[];
        removeLastItem<T>(inputs: Inputs.Lists.ListCloneDto<T>): T[];
        removeItemAtIndexFromEnd<T>(inputs: Inputs.Lists.RemoveItemAtIndexDto<T>): T[];
        removeItemsAtIndexes<T>(inputs: Inputs.Lists.RemoveItemsAtIndexesDto<T>): T[];
        removeAllItems<T>(inputs: Inputs.Lists.ListDto<T>): T[];
        removeNthItem<T>(inputs: Inputs.Lists.RemoveNthItemDto<T>): T[];
        randomRemoveThreshold<T>(inputs: Inputs.Lists.RandomThresholdDto<T>): T[];
        removeDuplicateNumbers(inputs: Inputs.Lists.RemoveDuplicatesDto<number>): number[];
        removeDuplicateNumbersTolerance(inputs: Inputs.Lists.RemoveDuplicatesToleranceDto<number>): number[];
        removeDuplicates<T>(inputs: Inputs.Lists.RemoveDuplicatesDto<T>): T[];
        addItem<T>(inputs: Inputs.Lists.AddItemDto<T>): T[];
        prependItem<T>(inputs: Inputs.Lists.AddItemDto<T>): T[];
        addItemFirstLast<T>(inputs: Inputs.Lists.AddItemFirstLastDto<T>): T[];
        concatenate<T>(inputs: Inputs.Lists.ConcatenateDto<T>): T[];
        createEmptyList(): [
        ];
        repeat<T>(inputs: Inputs.Lists.MultiplyItemDto<T>): T[];
        repeatInPattern<T>(inputs: Inputs.Lists.RepeatInPatternDto<T>): T[];
        sortNumber(inputs: Inputs.Lists.SortDto<number>): number[];
        sortTexts(inputs: Inputs.Lists.SortDto<string>): string[];
        sortByPropValue(inputs: Inputs.Lists.SortJsonDto<any>): any[];
        interleave<T>(inputs: Inputs.Lists.InterleaveDto<T>): T[];
    }
    declare class Logic {
        boolean(inputs: Inputs.Logic.BooleanDto): boolean;
        randomBooleans(inputs: Inputs.Logic.RandomBooleansDto): boolean[];
        twoThresholdRandomGradient(inputs: Inputs.Logic.TwoThresholdRandomGradientDto): boolean[];
        thresholdBooleanList(inputs: Inputs.Logic.ThresholdBooleanListDto): boolean[];
        thresholdGapsBooleanList(inputs: Inputs.Logic.ThresholdGapsBooleanListDto): boolean[];
        not(inputs: Inputs.Logic.BooleanDto): boolean;
        notList(inputs: Inputs.Logic.BooleanListDto): boolean[];
        compare<T>(inputs: Inputs.Logic.ComparisonDto<T>): boolean;
        valueGate<T>(inputs: Inputs.Logic.ValueGateDto<T>): T | undefined;
        firstDefinedValueGate<T, U>(inputs: Inputs.Logic.TwoValueGateDto<T, U>): T | U | undefined;
    }
    declare class MathBitByBit {
        number(inputs: Inputs.Math.NumberDto): number;
        twoNrOperation(inputs: Inputs.Math.ActionOnTwoNumbersDto): number;
        modulus(inputs: Inputs.Math.ModulusDto): number;
        roundToDecimals(inputs: Inputs.Math.RoundToDecimalsDto): number;
        roundAndRemoveTrailingZeros(inputs: Inputs.Math.RoundToDecimalsDto): number;
        oneNrOperation(inputs: Inputs.Math.ActionOnOneNumberDto): number;
        remap(inputs: Inputs.Math.RemapNumberDto): number;
        random(): number;
        randomNumber(inputs: Inputs.Math.RandomNumberDto): number;
        randomNumbers(inputs: Inputs.Math.RandomNumbersDto): number[];
        pi(): number;
        toFixed(inputs: Inputs.Math.ToFixedDto): string;
        add(inputs: Inputs.Math.TwoNumbersDto): number;
        subtract(inputs: Inputs.Math.TwoNumbersDto): number;
        multiply(inputs: Inputs.Math.TwoNumbersDto): number;
        divide(inputs: Inputs.Math.TwoNumbersDto): number;
        power(inputs: Inputs.Math.TwoNumbersDto): number;
        sqrt(inputs: Inputs.Math.NumberDto): number;
        abs(inputs: Inputs.Math.NumberDto): number;
        round(inputs: Inputs.Math.NumberDto): number;
        floor(inputs: Inputs.Math.NumberDto): number;
        ceil(inputs: Inputs.Math.NumberDto): number;
        negate(inputs: Inputs.Math.NumberDto): number;
        ln(inputs: Inputs.Math.NumberDto): number;
        log10(inputs: Inputs.Math.NumberDto): number;
        tenPow(inputs: Inputs.Math.NumberDto): number;
        sin(inputs: Inputs.Math.NumberDto): number;
        cos(inputs: Inputs.Math.NumberDto): number;
        tan(inputs: Inputs.Math.NumberDto): number;
        asin(inputs: Inputs.Math.NumberDto): number;
        acos(inputs: Inputs.Math.NumberDto): number;
        atan(inputs: Inputs.Math.NumberDto): number;
        exp(inputs: Inputs.Math.NumberDto): number;
        degToRad(inputs: Inputs.Math.NumberDto): number;
        radToDeg(inputs: Inputs.Math.NumberDto): number;
        convertLength(inputs: Inputs.Math.ConvertLengthDto): number;
        millimetresPerUnit(inputs: Inputs.Math.UnitOfLengthDto): number;
        toFractionText(inputs: Inputs.Math.FractionTextDto): string;
        ease(inputs: Inputs.Math.EaseDto): number;
        clamp(inputs: Inputs.Math.ClampDto): number;
        lerp(inputs: Inputs.Math.LerpDto): number;
        inverseLerp(inputs: Inputs.Math.InverseLerpDto): number;
        smoothstep(inputs: Inputs.Math.NumberDto): number;
        sign(inputs: Inputs.Math.NumberDto): number;
        fract(inputs: Inputs.Math.NumberDto): number;
        wrap(inputs: Inputs.Math.WrapDto): number;
        pingPong(inputs: Inputs.Math.PingPongDto): number;
        moveTowards(inputs: Inputs.Math.MoveTowardsDto): number;
        shortestAngle(inputs: Inputs.Math.ShortestAngleDto): number;
        niceStep(inputs: Inputs.Math.NiceStepDto): number;
        evalArithmetic(inputs: Inputs.Math.EvalArithmeticDto): number;
        private easeInSine;
        private easeOutSine;
        private easeInOutSine;
        private easeInQuad;
        private easeOutQuad;
        private easeInOutQuad;
        private easeInCubic;
        private easeOutCubic;
        private easeInOutCubic;
        private easeInQuart;
        private easeOutQuart;
        private easeInOutQuart;
        private easeInQuint;
        private easeOutQuint;
        private easeInOutQuint;
        private easeInExpo;
        private easeOutExpo;
        private easeInOutExpo;
        private easeInCirc;
        private easeOutCirc;
        private easeInOutCirc;
        private easeInBack;
        private easeOutBack;
        private easeInOutBack;
        private easeInElastic;
        private easeOutElastic;
        private easeInOutElastic;
        private easeInBounce;
        private easeOutBounce;
        private easeInOutBounce;
    }
    declare class MeshBitByBit {
        private readonly vector;
        private readonly polyline;
        constructor(vector: Vector, polyline: Polyline);
        signedDistanceToPlane(inputs: Inputs.Mesh.SignedDistanceFromPlaneToPointDto): number;
        closestPointOnTriangle(inputs: Inputs.Mesh.PointTriangleDto): Inputs.Base.TrianglePoint3;
        calculateTrianglePlane(inputs: Inputs.Mesh.TriangleToleranceDto): Inputs.Base.TrianglePlane3 | undefined;
        triangleTriangleIntersection(inputs: Inputs.Mesh.TriangleTriangleToleranceDto): Inputs.Base.Segment3 | undefined;
        meshMeshIntersectionSegments(inputs: Inputs.Mesh.MeshMeshToleranceDto): Inputs.Base.Segment3[];
        meshMeshIntersectionPolylines(inputs: Inputs.Mesh.MeshMeshToleranceDto): Inputs.Base.Polyline3[];
        meshMeshIntersectionPoints(inputs: Inputs.Mesh.MeshMeshToleranceDto): Inputs.Base.Point3[][];
        private computeIntersectionPoint;
        triangulatePolygon(inputs: Inputs.Mesh.PolygonWithHolesDto): Inputs.Base.Mesh3;
        triangulateLoops(inputs: Inputs.Mesh.TriangulateLoopsDto): Inputs.Base.Mesh3;
        signedVolume(inputs: Inputs.Mesh.MeshDto): number;
        meshesWithin(inputs: Inputs.Mesh.MeshesWithinDto): boolean;
        isPointInside(inputs: Inputs.Mesh.MeshPointDto): boolean;
        icosphere(inputs: Inputs.Mesh.IcosphereDto): Inputs.Base.Mesh3;
        frustum(inputs: Inputs.Mesh.FrustumDto): Inputs.Base.Mesh3;
        toIndexed(inputs: Inputs.Mesh.MeshToIndexedDto): Inputs.Base.IndexedMesh;
        fromIndexed(inputs: Inputs.Mesh.IndexedMeshDto): Inputs.Base.Mesh3;
        smoothNormals(inputs: Inputs.Mesh.IndexedMeshDto): Inputs.Base.IndexedMesh;
        creasedNormals(inputs: Inputs.Mesh.CreasedNormalsDto): Inputs.Base.IndexedMesh;
        windingPieces(inputs: Inputs.Mesh.IndexedMeshDto): Inputs.Base.MeshWindingPieces;
        orientConsistently(inputs: Inputs.Mesh.IndexedMeshDto): Inputs.Base.IndexedMesh;
    }
    declare class Point {
        private readonly geometryHelper;
        private readonly transforms;
        private readonly vector;
        private readonly lists;
        private readonly settings;
        constructor(geometryHelper: GeometryHelper, transforms: Transforms, vector: Vector, lists: Lists, settings?: () => BitbybitSettings);
        private onGround;
        transformPoint(inputs: Inputs.Point.TransformPointDto): Inputs.Base.Point3;
        transformPoints(inputs: Inputs.Point.TransformPointsDto): Inputs.Base.Point3[];
        transformsForPoints(inputs: Inputs.Point.TransformsForPointsDto): Inputs.Base.Point3[];
        translatePoints(inputs: Inputs.Point.TranslatePointsDto): Inputs.Base.Point3[];
        translatePointsWithVectors(inputs: Inputs.Point.TranslatePointsWithVectorsDto): Inputs.Base.Point3[];
        translateXYZPoints(inputs: Inputs.Point.TranslateXYZPointsDto): Inputs.Base.Point3[];
        scalePointsCenterXYZ(inputs: Inputs.Point.ScalePointsCenterXYZDto): Inputs.Base.Point3[];
        stretchPointsDirFromCenter(inputs: Inputs.Point.StretchPointsDirFromCenterDto): Inputs.Base.Point3[];
        rotatePointsCenterAxis(inputs: Inputs.Point.RotatePointsCenterAxisDto): Inputs.Base.Point3[];
        boundingBoxOfPoints(inputs: Inputs.Point.PointsDto): Inputs.Base.BoundingBox;
        closestPointFromPointsDistance(inputs: Inputs.Point.ClosestPointFromPointsDto): number;
        closestPointFromPointsIndex(inputs: Inputs.Point.ClosestPointFromPointsDto): number;
        closestPointFromPoints(inputs: Inputs.Point.ClosestPointFromPointsDto): Inputs.Base.Point3;
        distance(inputs: Inputs.Point.StartEndPointsDto): number;
        distancesToPoints(inputs: Inputs.Point.StartEndPointsListDto): number[];
        multiplyPoint(inputs: Inputs.Point.MultiplyPointDto): Inputs.Base.Point3[];
        getX(inputs: Inputs.Point.PointDto): number;
        getY(inputs: Inputs.Point.PointDto): number;
        getZ(inputs: Inputs.Point.PointDto): number;
        averagePoint(inputs: Inputs.Point.PointsDto): Inputs.Base.Point3;
        pointXYZ(inputs: Inputs.Point.PointXYZDto): Inputs.Base.Point3;
        pointXY(inputs: Inputs.Point.PointXYDto): Inputs.Base.Point2;
        spiral(inputs: Inputs.Point.SpiralDto): Inputs.Base.Point3[];
        hexGrid(inputs: Inputs.Point.HexGridCentersDto): Inputs.Base.Point3[];
        hexGridScaledToFit(inputs: Inputs.Point.HexGridScaledToFitDto): Models.Point.HexGridData;
        maxFilletRadius(inputs: Inputs.Point.ThreePointsToleranceDto): number;
        maxFilletRadiusHalfLine(inputs: Inputs.Point.ThreePointsToleranceDto): number;
        maxFilletsHalfLine(inputs: Inputs.Point.PointsMaxFilletsHalfLineDto): number[];
        safestPointsMaxFilletHalfLine(inputs: Inputs.Point.PointsMaxFilletsHalfLineDto): number;
        removeConsecutiveDuplicates(inputs: Inputs.Point.RemoveConsecutiveDuplicatesDto): Inputs.Base.Point3[];
        normalFromThreePoints(inputs: Inputs.Point.ThreePointsNormalDto): Inputs.Base.Vector3 | undefined;
        private closestPointFromPointData;
        twoPointsAlmostEqual(inputs: Inputs.Point.TwoPointsToleranceDto): boolean;
        sortPoints(inputs: Inputs.Point.PointsDto): Inputs.Base.Point3[];
        private getRegularHexagonVertices;
        arcThroughThreePoints(inputs: Inputs.Point.ArcThroughThreePointsDto): Inputs.Base.Point3[];
    }
    interface SweepPath {
        readonly points: Inputs.Base.Point3[];
        readonly tangents: Inputs.Base.Vector3[];
        readonly axes: Inputs.Base.Vector3[];
    }
    declare class Polyline {
        private readonly vector;
        private readonly point;
        private readonly line;
        private readonly geometryHelper;
        constructor(vector: Vector, point: Point, line: Line, geometryHelper: GeometryHelper);
        length(inputs: Inputs.Polyline.PolylineDto): number;
        countPoints(inputs: Inputs.Polyline.PolylineDto): number;
        getPoints(inputs: Inputs.Polyline.PolylineDto): Inputs.Base.Point3[];
        reverse(inputs: Inputs.Polyline.PolylineDto): Inputs.Polyline.PolylinePropertiesDto;
        transformPolyline(inputs: Inputs.Polyline.TransformPolylineDto): Inputs.Polyline.PolylinePropertiesDto;
        create(inputs: Inputs.Polyline.PolylineCreateDto): Inputs.Polyline.PolylinePropertiesDto;
        polylineToLines(inputs: Inputs.Polyline.PolylineDto): Inputs.Base.Line3[];
        polylineToSegments(inputs: Inputs.Polyline.PolylineDto): Inputs.Base.Segment3[];
        polylineSelfIntersection(inputs: Inputs.Polyline.PolylineToleranceDto): Inputs.Base.Point3[];
        twoPolylineIntersection(inputs: Inputs.Polyline.TwoPolylinesToleranceDto): Inputs.Base.Point3[];
        sortSegmentsIntoPolylines(inputs: Inputs.Polyline.SegmentsToleranceDto): Inputs.Base.Polyline3[];
        maxFilletsHalfLine(inputs: Inputs.Polyline.PolylineToleranceDto): number[];
        safestFilletRadius(inputs: Inputs.Polyline.PolylineToleranceDto): number;
        polygonNormal(inputs: Inputs.Polyline.PolylineDto): Inputs.Base.Vector3 | undefined;
        polygonArea(inputs: Inputs.Polyline.PolylineDto): number;
        signedArea2d(inputs: Inputs.Polyline.Polygon2Dto): number;
        perimeter2d(inputs: Inputs.Polyline.Polygon2Dto): number;
        isPointInside2d(inputs: Inputs.Polyline.PointInPolygon2Dto): boolean;
        orient2d(inputs: Inputs.Polyline.OrientPolygon2Dto): Inputs.Base.Point2[];
        roundCorners2d(inputs: Inputs.Polyline.RoundPolygon2Dto): Inputs.Base.Point2[];
        clipByLine2d(inputs: Inputs.Polyline.ClipPolygonByLine2Dto): Inputs.Base.Point2[];
        tangents(inputs: Inputs.Polyline.PolylineTangentsDto): Inputs.Base.Vector3[];
        sweepFrames(inputs: Inputs.Polyline.PolylineSweepDto): Inputs.Base.Frame[];
        sweepPlacements(inputs: Inputs.Polyline.PolylineSweepDto): Inputs.Base.TransformMatrix[];
        roundCorners(inputs: Inputs.Polyline.RoundPolylineDto): Inputs.Polyline.PolylinePropertiesDto;
        private newellOf;
        private sweepOf;
        private pathOf;
        private outlineOf;
        private pointOf;
        private isPoint2;
        private directionOf;
        private segmentsFor;
    }
    declare class Recipes {
        private readonly settings;
        constructor(settings?: () => BitbybitSettings);
        check(inputs: Inputs.Recipes.RecipeDto): RecipeIssue[];
        read(inputs: Inputs.Recipes.RecipeDto): Inputs.Base.Recipe;
        surfaceMeshes(inputs: Inputs.Recipes.RecipeSurfaceMeshesDto): (RecipeSurfaceMesh | undefined)[];
        sourceOf(inputs: Inputs.Recipes.RecipeSourceDto): RecipeSource;
    }
    declare class TextBitByBit {
        private readonly point;
        private readonly settings;
        constructor(point: Point, settings?: () => BitbybitSettings);
        create(inputs: Inputs.Text.TextDto): string;
        split(inputs: Inputs.Text.TextSplitDto): string[];
        replaceAll(inputs: Inputs.Text.TextReplaceDto): string;
        join(inputs: Inputs.Text.TextJoinDto): string;
        toString<T>(inputs: Inputs.Text.ToStringDto<T>): string;
        toStringEach<T>(inputs: Inputs.Text.ToStringEachDto<T>): string[];
        format(inputs: Inputs.Text.TextFormatDto): string;
        includes(inputs: Inputs.Text.TextSearchDto): boolean;
        startsWith(inputs: Inputs.Text.TextSearchDto): boolean;
        endsWith(inputs: Inputs.Text.TextSearchDto): boolean;
        indexOf(inputs: Inputs.Text.TextSearchDto): number;
        lastIndexOf(inputs: Inputs.Text.TextSearchDto): number;
        substring(inputs: Inputs.Text.TextSubstringDto): string;
        slice(inputs: Inputs.Text.TextSubstringDto): string;
        charAt(inputs: Inputs.Text.TextIndexDto): string;
        trim(inputs: Inputs.Text.TextDto): string;
        trimStart(inputs: Inputs.Text.TextDto): string;
        trimEnd(inputs: Inputs.Text.TextDto): string;
        padStart(inputs: Inputs.Text.TextPadDto): string;
        padEnd(inputs: Inputs.Text.TextPadDto): string;
        toUpperCase(inputs: Inputs.Text.TextDto): string;
        toLowerCase(inputs: Inputs.Text.TextDto): string;
        toUpperCaseFirst(inputs: Inputs.Text.TextDto): string;
        toLowerCaseFirst(inputs: Inputs.Text.TextDto): string;
        repeat(inputs: Inputs.Text.TextRepeatDto): string;
        reverse(inputs: Inputs.Text.TextDto): string;
        length(inputs: Inputs.Text.TextDto): number;
        isEmpty(inputs: Inputs.Text.TextDto): boolean;
        concat(inputs: Inputs.Text.TextConcatDto): string;
        regexTest(inputs: Inputs.Text.TextRegexDto): boolean;
        regexMatch(inputs: Inputs.Text.TextRegexDto): string[] | null;
        regexReplace(inputs: Inputs.Text.TextRegexReplaceDto): string;
        regexSearch(inputs: Inputs.Text.TextRegexDto): number;
        regexSplit(inputs: Inputs.Text.TextRegexDto): string[];
        vectorChar(inputs: Inputs.Text.VectorCharDto): Models.Text.VectorCharData;
        vectorText(inputs: Inputs.Text.VectorTextDto): Models.Text.VectorTextData[];
        private onGround;
        private vectorParamsChar;
        private translateLine;
    }
    declare class Transforms {
        private readonly vector;
        private readonly math;
        constructor(vector: Vector, math: MathBitByBit);
        combine(inputs: Inputs.Transforms.TransformationDto): Base.TransformMatrixes;
        rigidInverse(inputs: Inputs.Transforms.TransformationDto): Base.TransformMatrixes;
        determinant(inputs: Inputs.Transforms.TransformationDto): number;
        isRigid(inputs: Inputs.Transforms.TransformationToleranceDto): boolean;
        rotationCenterAxis(inputs: Inputs.Transforms.RotationCenterAxisDto): Base.TransformMatrixes;
        rotationCenterX(inputs: Inputs.Transforms.RotationCenterDto): Base.TransformMatrixes;
        rotationCenterY(inputs: Inputs.Transforms.RotationCenterDto): Base.TransformMatrixes;
        rotationCenterZ(inputs: Inputs.Transforms.RotationCenterDto): Base.TransformMatrixes;
        rotationCenterYawPitchRoll(inputs: Inputs.Transforms.RotationCenterYawPitchRollDto): Base.TransformMatrixes;
        scaleCenterXYZ(inputs: Inputs.Transforms.ScaleCenterXYZDto): Base.TransformMatrixes;
        scaleXYZ(inputs: Inputs.Transforms.ScaleXYZDto): Base.TransformMatrixes;
        stretchDirFromCenter(inputs: Inputs.Transforms.StretchDirCenterDto): Base.TransformMatrixes;
        uniformScale(inputs: Inputs.Transforms.UniformScaleDto): Base.TransformMatrixes;
        uniformScaleFromCenter(inputs: Inputs.Transforms.UniformScaleFromCenterDto): Base.TransformMatrixes;
        translationXYZ(inputs: Inputs.Transforms.TranslationXYZDto): Base.TransformMatrixes;
        translationsXYZ(inputs: Inputs.Transforms.TranslationsXYZDto): Base.TransformMatrixes[];
        identity(): Base.TransformMatrix;
        quaternionFromAxisAngle(inputs: Inputs.Transforms.AxisAngleDto): Base.Quaternion;
        quaternionFromEuler(inputs: Inputs.Transforms.EulerAnglesDto): Base.Quaternion;
        quaternionToEuler(inputs: Inputs.Transforms.QuaternionDto): Base.Vector3;
        quaternionCombine(inputs: Inputs.Transforms.TwoQuaternionsDto): Base.Quaternion;
        quaternionRotateVector(inputs: Inputs.Transforms.QuaternionVectorDto): Base.Vector3;
        quaternionFromFrame(inputs: Inputs.Frame.FrameDto): Base.Quaternion;
        quaternionToMatrix(inputs: Inputs.Transforms.QuaternionDto): Base.TransformMatrix;
        private unitQuaternionOf;
        private translation;
        private scaling;
        private rotationAxis;
        private rotationX;
        private rotationY;
        private rotationZ;
        private rotationYawPitchRoll;
        private stretchDirection;
        private matricesOf;
    }
    declare class Vector {
        private readonly math;
        private readonly geometryHelper;
        constructor(math: MathBitByBit, geometryHelper: GeometryHelper);
        removeAllDuplicateVectors(inputs: Inputs.Vector.RemoveAllDuplicateVectorsDto): number[][];
        removeConsecutiveDuplicateVectors(inputs: Inputs.Vector.RemoveConsecutiveDuplicateVectorsDto): number[][];
        vectorsTheSame(inputs: Inputs.Vector.VectorsTheSameDto): boolean;
        angleBetween(inputs: Inputs.Vector.TwoVectorsDto): number;
        angleBetweenNormalized2d(inputs: Inputs.Vector.TwoVectorsDto): number;
        positiveAngleBetween(inputs: Inputs.Vector.TwoVectorsReferenceDto): number;
        addAll(inputs: Inputs.Vector.VectorsDto): number[];
        add(inputs: Inputs.Vector.TwoVectorsDto): number[];
        all(inputs: Inputs.Vector.VectorBoolDto): boolean;
        cross(inputs: Inputs.Vector.TwoVectorsDto): number[];
        distSquared(inputs: Inputs.Vector.TwoVectorsDto): number;
        dist(inputs: Inputs.Vector.TwoVectorsDto): number;
        div(inputs: Inputs.Vector.VectorScalarDto): number[];
        domain(inputs: Inputs.Vector.VectorDto): number;
        dot(inputs: Inputs.Vector.TwoVectorsDto): number;
        finite(inputs: Inputs.Vector.VectorDto): boolean[];
        isZero(inputs: Inputs.Vector.VectorDto): boolean;
        lerp(inputs: Inputs.Vector.FractionTwoVectorsDto): number[];
        max(inputs: Inputs.Vector.VectorDto): number;
        min(inputs: Inputs.Vector.VectorDto): number;
        mul(inputs: Inputs.Vector.VectorScalarDto): number[];
        neg(inputs: Inputs.Vector.VectorDto): number[];
        normSquared(inputs: Inputs.Vector.VectorDto): number;
        norm(inputs: Inputs.Vector.VectorDto): number;
        normalized(inputs: Inputs.Vector.VectorDto): number[] | undefined;
        onRay(inputs: Inputs.Vector.RayPointDto): number[];
        vectorXYZ(inputs: Inputs.Vector.VectorXYZDto): Inputs.Base.Vector3;
        vectorXY(inputs: Inputs.Vector.VectorXYDto): Inputs.Base.Vector2;
        range(inputs: Inputs.Vector.RangeMaxDto): number[];
        signedAngleBetween(inputs: Inputs.Vector.TwoVectorsReferenceDto): number;
        span(inputs: Inputs.Vector.SpanDto): number[];
        spanEaseItems(inputs: Inputs.Vector.SpanEaseItemsDto): number[];
        spanLinearItems(inputs: Inputs.Vector.SpanLinearItemsDto): number[];
        sub(inputs: Inputs.Vector.TwoVectorsDto): number[];
        sum(inputs: Inputs.Vector.VectorDto): number;
        lengthSq(inputs: Inputs.Vector.Vector3Dto): number;
        length(inputs: Inputs.Vector.Vector3Dto): number;
        parseNumbers(inputs: Inputs.Vector.VectorStringDto): number[];
    }
    declare class Asset {
        assetManager: AssetManager;
        constructor();
        getFile(inputs: Inputs.Asset.GetAssetDto): Promise<File>;
        getTextFile(inputs: Inputs.Asset.GetAssetDto): Promise<string>;
        getLocalFile(inputs: Inputs.Asset.GetAssetDto): Promise<File | File[]>;
        getLocalTextFile(inputs: Inputs.Asset.GetAssetDto): Promise<string | string[]>;
        fetchBlob(inputs: Inputs.Asset.FetchDto): Promise<Blob>;
        fetchFile(inputs: Inputs.Asset.FetchDto): Promise<File>;
        fetchJSON(inputs: Inputs.Asset.FetchDto): Promise<any>;
        fetchText(inputs: Inputs.Asset.FetchDto): Promise<string>;
        createObjectURL(inputs: Inputs.Asset.FileDto): string;
        createObjectURLs(inputs: Inputs.Asset.FilesDto): string[];
        download(inputs: Inputs.Asset.DownloadDto): void;
        toArrayBuffer(inputs: Inputs.Asset.FileDto): Promise<ArrayBuffer>;
        toUint8Array(inputs: Inputs.Asset.FileDto): Promise<Uint8Array>;
        blobToFile(inputs: Inputs.Asset.BlobToFileDto): File;
        fileToBlob(inputs: Inputs.Asset.FileDto): Blob;
        arrayBufferToUint8Array(inputs: Inputs.Asset.ArrayBufferToUint8ArrayDto): Uint8Array;
        uint8ArrayToArrayBuffer(inputs: Inputs.Asset.Uint8ArrayToArrayBufferDto): ArrayBuffer;
    }
    declare namespace BaseTypes {
        class IntervalDto {
            min: number;
            max: number;
        }
        class UVDto {
            u: number;
            v: number;
        }
        class CurveCurveIntersection {
            point0: number[];
            point1: number[];
            u0: number;
            u1: number;
        }
        class CurveSurfaceIntersection {
            u: number;
            uv: UVDto;
            curvePoint: number[];
            surfacePoint: number[];
        }
        class SurfaceSurfaceIntersectionPoint {
            uv0: UVDto;
            uv1: UVDto;
            point: number[];
            dist: number;
        }
    }
    declare class CSVBitByBit {
        parseToArray(inputs: Inputs.CSV.ParseToArrayDto): string[][];
        parseToJson<T = Record<string, string | number>>(inputs: Inputs.CSV.ParseToJsonDto): T[];
        parseToJsonWithHeaders<T = Record<string, string | number>>(inputs: Inputs.CSV.ParseToJsonWithHeadersDto): T[];
        queryColumn(inputs: Inputs.CSV.QueryColumnDto): (string | number)[];
        queryRowsByValue<T = Record<string, string | number>>(inputs: Inputs.CSV.QueryRowsByValueDto): T[];
        arrayToCsv(inputs: Inputs.CSV.ArrayToCsvDto): string;
        jsonToCsv<T = Record<string, unknown>>(inputs: Inputs.CSV.JsonToCsvDto<T>): string;
        jsonToCsvAuto<T = Record<string, unknown>>(inputs: Inputs.CSV.JsonToCsvAutoDto<T>): string;
        getHeaders(inputs: Inputs.CSV.GetHeadersDto): string[];
        getRowCount(inputs: Inputs.CSV.GetRowCountDto): number;
        getColumnCount(inputs: Inputs.CSV.ParseToArrayDto): number;
        private parseCsvLine;
        private escapeCsvCell;
        private convertEscapeSequences;
    }
    declare class IFCWElements extends IFCElements {
        private readonly occt;
        addShape(inputs: Inputs.IFC.AddShapeElementDto<Inputs.IFC.IfcModelPointer, Inputs.OCCT.TopoDSShapePointer>): Promise<Inputs.IFC.IfcModelPointer>;
    }
    declare class IFCWGeometry extends IFCGeometry {
        private readonly occt;
        toShapes(inputs: Inputs.IFC.GeometryToShapesDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.OCCT.TopoDSShapePointer[]>;
        toDocument(inputs: Inputs.IFC.GeometryToDocumentDto<Inputs.IFC.IfcModelPointer>): Promise<Inputs.OCCT.TDocStdDocumentPointer>;
        toStep(inputs: Inputs.IFC.GeometryToStepDto<Inputs.IFC.IfcModelPointer>): Promise<Uint8Array>;
    }
    declare class IFCW extends IFCBitByBit {
        readonly geometry: IFCWGeometry;
        readonly elements: IFCWElements;
    }
    declare class JSONBitByBit {
        private readonly context;
        stringify(inputs: Inputs.JSON.StringifyDto): string;
        parse(inputs: Inputs.JSON.ParseDto): any;
        query(inputs: Inputs.JSON.QueryDto): any;
        setValueOnProp(inputs: Inputs.JSON.SetValueOnPropDto): any;
        getJsonFromArrayByFirstPropMatch(inputs: Inputs.JSON.GetJsonFromArrayByFirstPropMatchDto): any;
        getValueOnProp(inputs: Inputs.JSON.GetValueOnPropDto): any;
        setValue(inputs: Inputs.JSON.SetValueDto): any;
        setValuesOnPaths(inputs: Inputs.JSON.SetValuesOnPathsDto): any;
        paths(inputs: Inputs.JSON.PathsDto): any;
        createEmpty(): any;
        previewAndSaveJson(inputs: Inputs.JSON.JsonDto): void;
        previewJson(inputs: Inputs.JSON.JsonDto): void;
    }
    declare class OCCTWIO extends OCCTIO {
        readonly occWorkerManager: OCCTWorkerManager;
        private readonly context;
        loadSTEPorIGES(inputs: Inputs.OCCT.ImportStepIgesDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
        loadSTEPorIGESFromText(inputs: Inputs.OCCT.ImportStepIgesFromTextDto): Promise<Inputs.OCCT.TopoDSShapePointer>;
    }
    declare class OCCTW extends OCCT {
        readonly context: ContextBase;
        readonly occWorkerManager: OCCTWorkerManager;
        readonly io: OCCTWIO;
    }
    declare class Tag {
        private readonly context;
        create(inputs: Inputs.Tag.TagDto): Inputs.Tag.TagDto;
        drawTag(inputs: Inputs.Tag.DrawTagDto): Inputs.Tag.TagDto;
        drawTags(inputs: Inputs.Tag.DrawTagsDto): Inputs.Tag.TagDto[];
    }
    declare class Time {
        private context;
        registerRenderFunction(update: (timePassedMs: number) => void): void;
    }
    declare class VerbCurveCircle {
        private readonly context;
        private readonly math;
        createCircle(inputs: Inputs.Verb.CircleParametersDto): any;
        createArc(inputs: Inputs.Verb.ArcParametersDto): any;
        center(inputs: Inputs.Verb.CircleDto): number[];
        radius(inputs: Inputs.Verb.CircleDto): number;
        maxAngle(inputs: Inputs.Verb.CircleDto): number;
        minAngle(inputs: Inputs.Verb.CircleDto): number;
        xAxis(inputs: Inputs.Verb.CircleDto): number[];
        yAxis(inputs: Inputs.Verb.CircleDto): number[];
    }
    declare class VerbCurveEllipse {
        private readonly context;
        private readonly math;
        createEllipse(inputs: Inputs.Verb.EllipseParametersDto): any;
        createArc(inputs: Inputs.Verb.EllipseArcParametersDto): any;
        center(inputs: Inputs.Verb.EllipseDto): number[];
        maxAngle(inputs: Inputs.Verb.EllipseDto): number;
        minAngle(inputs: Inputs.Verb.EllipseDto): number;
        xAxis(inputs: Inputs.Verb.EllipseDto): number[];
        yAxis(inputs: Inputs.Verb.EllipseDto): number[];
    }
    declare class VerbCurve {
        private readonly context;
        private readonly geometryHelper;
        private readonly math;
        readonly circle: VerbCurveCircle;
        readonly ellipse: VerbCurveEllipse;
        createCurveByKnotsControlPointsWeights(inputs: Inputs.Verb.CurveNurbsDataDto): any;
        createCurveByPoints(inputs: Inputs.Verb.CurvePathDataDto): any;
        convertLinesToNurbsCurves(inputs: Inputs.Verb.LinesDto): any[];
        convertLineToNurbsCurve(inputs: Inputs.Verb.LineDto): any;
        convertPolylineToNurbsCurve(inputs: Inputs.Verb.PolylineDto): any;
        convertPolylinesToNurbsCurves(inputs: Inputs.Verb.PolylinesDto): any[];
        createBezierCurve(inputs: Inputs.Verb.BezierCurveDto): any;
        clone(inputs: Inputs.Verb.CurveDto): any;
        closestParam(inputs: Inputs.Verb.ClosestPointDto): number;
        closestParams(inputs: Inputs.Verb.ClosestPointsDto): number[];
        closestPoint(inputs: Inputs.Verb.ClosestPointDto): Inputs.Base.Point3;
        closestPoints(inputs: Inputs.Verb.ClosestPointsDto): Inputs.Base.Point3[];
        controlPoints(inputs: Inputs.Verb.CurveDto): Inputs.Base.Point3[];
        degree(inputs: Inputs.Verb.CurveDto): number;
        derivatives(inputs: Inputs.Verb.CurveDerivativesDto): number[];
        divideByEqualArcLengthToParams(inputs: Inputs.Verb.CurveSubdivisionsDto): number[];
        divideByEqualArcLengthToPoints(inputs: Inputs.Verb.CurveSubdivisionsDto): Inputs.Base.Point3[];
        divideByArcLengthToParams(inputs: Inputs.Verb.CurveDivideLengthDto): number[];
        divideByArcLengthToPoints(inputs: Inputs.Verb.CurveDivideLengthDto): Inputs.Base.Point3[];
        divideCurvesByEqualArcLengthToPoints(inputs: Inputs.Verb.CurvesSubdivisionsDto): Inputs.Base.Point3[][];
        divideCurvesByArcLengthToPoints(inputs: Inputs.Verb.CurvesDivideLengthDto): Inputs.Base.Point3[][];
        domain(inputs: Inputs.Verb.CurveDto): BaseTypes.IntervalDto;
        startPoint(inputs: Inputs.Verb.CurveDto): Inputs.Base.Point3;
        endPoint(inputs: Inputs.Verb.CurveDto): Inputs.Base.Point3;
        startPoints(inputs: Inputs.Verb.CurvesDto): Inputs.Base.Point3[];
        endPoints(inputs: Inputs.Verb.CurvesDto): Inputs.Base.Point3[];
        knots(inputs: Inputs.Verb.CurveDto): number[];
        lengthAtParam(inputs: Inputs.Verb.CurveParameterDto): number;
        length(inputs: Inputs.Verb.CurveDto): number;
        paramAtLength(inputs: Inputs.Verb.CurveLengthToleranceDto): number;
        pointAtParam(inputs: Inputs.Verb.CurveParameterDto): Inputs.Base.Point3;
        pointsAtParam(inputs: Inputs.Verb.CurvesParameterDto): Inputs.Base.Point3[];
        reverse(inputs: Inputs.Verb.CurveDto): any;
        split(inputs: Inputs.Verb.CurveParameterDto): any[];
        tangent(inputs: Inputs.Verb.CurveParameterDto): Inputs.Base.Vector3;
        tessellate(inputs: Inputs.Verb.CurveToleranceDto): Inputs.Base.Point3[];
        transform(inputs: Inputs.Verb.CurveTransformDto): any;
        transformCurves(inputs: Inputs.Verb.CurvesTransformDto): any[];
        weights(inputs: Inputs.Verb.CurveDto): number[];
    }
    declare class VerbIntersect {
        private readonly context;
        curves(inputs: Inputs.Verb.CurveCurveDto): BaseTypes.CurveCurveIntersection[];
        curveAndSurface(inputs: Inputs.Verb.CurveSurfaceDto): BaseTypes.CurveSurfaceIntersection[];
        surfaces(inputs: Inputs.Verb.SurfaceSurfaceDto): any[];
        curveCurveFirstParams(inputs: Inputs.Verb.CurveCurveIntersectionsDto): number[];
        curveCurveSecondParams(inputs: Inputs.Verb.CurveCurveIntersectionsDto): number[];
        curveCurveFirstPoints(inputs: Inputs.Verb.CurveCurveIntersectionsDto): number[][];
        curveCurveSecondPoints(inputs: Inputs.Verb.CurveCurveIntersectionsDto): number[][];
        curveSurfaceCurveParams(inputs: Inputs.Verb.CurveSurfaceIntersectionsDto): number[];
        curveSurfaceSurfaceParams(inputs: Inputs.Verb.CurveSurfaceIntersectionsDto): BaseTypes.UVDto[];
        curveSurfaceCurvePoints(inputs: Inputs.Verb.CurveSurfaceIntersectionsDto): number[][];
        curveSurfaceSurfacePoints(inputs: Inputs.Verb.CurveSurfaceIntersectionsDto): number[][];
    }
    declare class VerbSurfaceConical {
        private readonly context;
        create(inputs: Inputs.Verb.ConeAndCylinderParametersDto): any;
        axis(inputs: Inputs.Verb.ConeDto): number[];
        base(inputs: Inputs.Verb.ConeDto): number[];
        height(inputs: Inputs.Verb.ConeDto): number;
        radius(inputs: Inputs.Verb.ConeDto): number;
        xAxis(inputs: Inputs.Verb.ConeDto): number[];
    }
    declare class VerbSurfaceCylindrical {
        private readonly context;
        create(inputs: Inputs.Verb.ConeAndCylinderParametersDto): any;
        axis(inputs: Inputs.Verb.CylinderDto): number[];
        base(inputs: Inputs.Verb.CylinderDto): number[];
        height(inputs: Inputs.Verb.CylinderDto): number;
        radius(inputs: Inputs.Verb.CylinderDto): number;
        xAxis(inputs: Inputs.Verb.CylinderDto): number[];
    }
    declare class VerbSurfaceExtrusion {
        private readonly context;
        create(inputs: Inputs.Verb.ExtrusionParametersDto): any;
        direction(inputs: Inputs.Verb.ExtrusionDto): number[];
        profile(inputs: Inputs.Verb.ExtrusionDto): number[];
    }
    declare class VerbSurfaceRevolved {
        private readonly context;
        private readonly math;
        create(inputs: Inputs.Verb.RevolutionParametersDto): any;
        profile(inputs: Inputs.Verb.RevolutionDto): any;
        center(inputs: Inputs.Verb.RevolutionDto): number[];
        axis(inputs: Inputs.Verb.RevolutionDto): number[];
        angle(inputs: Inputs.Verb.RevolutionDto): number;
    }
    declare class VerbSurfaceSpherical {
        private readonly context;
        create(inputs: Inputs.Verb.SphericalParametersDto): any;
        radius(inputs: Inputs.Verb.SphereDto): number;
        center(inputs: Inputs.Verb.SphereDto): number[];
    }
    declare class VerbSurfaceSweep {
        private readonly context;
        create(inputs: Inputs.Verb.SweepParametersDto): any;
        profile(inputs: Inputs.Verb.SweepDto): any;
        rail(inputs: Inputs.Verb.SweepDto): any;
    }
    declare class VerbSurface {
        private readonly context;
        private readonly geometryHelper;
        readonly cone: VerbSurfaceConical;
        readonly cylinder: VerbSurfaceCylindrical;
        readonly extrusion: VerbSurfaceExtrusion;
        readonly sphere: VerbSurfaceSpherical;
        readonly revolved: VerbSurfaceRevolved;
        readonly sweep: VerbSurfaceSweep;
        boundaries(inputs: Inputs.Verb.SurfaceDto): any[];
        createSurfaceByCorners(inputs: Inputs.Verb.CornersDto): any;
        createSurfaceByKnotsControlPointsWeights(inputs: Inputs.Verb.KnotsControlPointsWeightsDto): any;
        createSurfaceByLoftingCurves(inputs: Inputs.Verb.LoftCurvesDto): any;
        clone(inputs: Inputs.Verb.SurfaceDto): any;
        closestParam(inputs: Inputs.Verb.SurfaceParamDto): BaseTypes.UVDto;
        closestPoint(inputs: Inputs.Verb.SurfaceParamDto): number[];
        controlPoints(inputs: Inputs.Verb.SurfaceDto): number[][][];
        degreeU(inputs: Inputs.Verb.SurfaceDto): number;
        degreeV(inputs: Inputs.Verb.SurfaceDto): number;
        derivatives(inputs: Inputs.Verb.DerivativesDto): number[][][];
        domainU(inputs: Inputs.Verb.SurfaceDto): BaseTypes.IntervalDto;
        domainV(inputs: Inputs.Verb.SurfaceDto): BaseTypes.IntervalDto;
        isocurve(inputs: Inputs.Verb.SurfaceParameterDto): any;
        isocurvesSubdivision(inputs: Inputs.Verb.IsocurveSubdivisionDto): any[];
        isocurvesAtParams(inputs: Inputs.Verb.IsocurvesParametersDto): any[];
        knotsU(inputs: Inputs.Verb.SurfaceDto): number[];
        knotsV(inputs: Inputs.Verb.SurfaceDto): number[];
        normal(inputs: Inputs.Verb.SurfaceLocationDto): number[];
        point(inputs: Inputs.Verb.SurfaceLocationDto): number[];
        reverse(inputs: Inputs.Verb.SurfaceDto): any;
        split(inputs: Inputs.Verb.SurfaceParameterDto): any[];
        transformSurface(inputs: Inputs.Verb.SurfaceTransformDto): any;
        weights(inputs: Inputs.Verb.SurfaceDto): number[][];
    }
    declare class Verb {
        private readonly math;
        readonly curve: VerbCurve;
        readonly surface: VerbSurface;
        readonly intersect: VerbIntersect;
    }
    declare class AdvancedAdv {
        private readonly occWorkerManager;
        private readonly context;
        private readonly draw;
        private readonly occt;
        text3d: Text3D;
        patterns: Patterns;
    }
    declare class FacePatterns {
        private readonly occWorkerManager;
        private readonly context;
        private readonly draw;
        private readonly occt;
        pyramidSimple: PyramidSimple;
    }
    declare class PyramidSimple {
        private readonly occWorkerManager;
        private readonly context;
        private readonly draw;
        createPyramidSimple(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleData<Inputs.OCCT.TopoDSShapePointer>>;
        createPyramidSimpleAffectors(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleAffectorsDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleData<Inputs.OCCT.TopoDSShapePointer>>;
        drawModel(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleData<Inputs.OCCT.TopoDSShapePointer>): Promise<Group>;
        getCompoundShape(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer;
        getCompoundShapeOnFace(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelFaceIndexDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer;
        getCompoundShapeCellOnFace(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelFaceCellIndexDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer;
        getAllPyramidCells(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelDto<Inputs.OCCT.TopoDSShapePointer>): Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleCellPart<Inputs.OCCT.TopoDSShapePointer>[];
        getAllPyramidCellsOnFace(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelFaceIndexDto<Inputs.OCCT.TopoDSShapePointer>): Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleCellPart<Inputs.OCCT.TopoDSShapePointer>[];
        getAllPyramidUCellsOnFace(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelFaceIndexDto<Inputs.OCCT.TopoDSShapePointer>): Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleCellPart<Inputs.OCCT.TopoDSShapePointer>[];
        getAllPyramidUCellsOnFaceAtU(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelFaceCellsUIndexDto<Inputs.OCCT.TopoDSShapePointer>): Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleCellPart<Inputs.OCCT.TopoDSShapePointer>[];
        getAllPyramidUCellsOnFaceAtV(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelFaceCellsVIndexDto<Inputs.OCCT.TopoDSShapePointer>): Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleCellPart<Inputs.OCCT.TopoDSShapePointer>[];
        getCellOnIndex(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelFaceCellIndexDto<Inputs.OCCT.TopoDSShapePointer>): Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleCellPart<Inputs.OCCT.TopoDSShapePointer>;
        getTopPointsOfCells(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelCellsDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.Base.Point3[];
        getCenterPointsOfCells(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelCellsDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.Base.Point3[];
        getCornerPointsOfCells(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelCellsDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.Base.Point3[][];
        getCornerPointOfCells(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelCellsIndexDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.Base.Point3[];
        getCornerNormalOfCells(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelCellsIndexDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.Base.Point3[];
        getCornerNormalsOfCells(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelCellsDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.Base.Point3[][];
        getCompoundShapesOfCells(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelCellsDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer[];
        getFaceShapesOfCells(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelCellsIndexDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer[];
        getWireShapesOfCells(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelCellsIndexDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer[];
        getStartPolylineWireU(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelFaceIndexDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer;
        getEndPolylineWireU(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelFaceIndexDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer;
        getStartPolylineWireV(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelFaceIndexDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer;
        getEndPolylineWireV(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelFaceIndexDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer;
        getPolylineWiresUCompound(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelFaceIndexDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer;
        getPolylineWiresVCompound(inputs: Advanced.Patterns.FacePatterns.PyramidSimple.PyramidSimpleModelFaceIndexDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer;
    }
    declare class Patterns {
        private readonly occWorkerManager;
        private readonly context;
        private readonly draw;
        private readonly occt;
        facePatterns: FacePatterns;
    }
    declare class Text3D {
        private readonly occWorkerManager;
        private readonly context;
        private readonly draw;
        create(inputs: Advanced.Text3D.Text3DDto): Promise<Advanced.Text3D.Text3DData<Inputs.OCCT.TopoDSShapePointer>>;
        createTextOnFace(inputs: Advanced.Text3D.Text3DFaceDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Advanced.Text3D.Text3DData<Inputs.OCCT.TopoDSShapePointer>>;
        createTextsOnFace(inputs: Advanced.Text3D.Texts3DFaceDto<Inputs.OCCT.TopoDSFacePointer>): Promise<Advanced.Text3D.Text3DData<Inputs.OCCT.TopoDSShapePointer>>;
        definition3dTextOnFace(inputs: Advanced.Text3D.Text3DFaceDefinitionDto): Advanced.Text3D.Text3DFaceDefinitionDto;
        drawModel(inputs: Advanced.Text3D.Text3DData<Inputs.OCCT.TopoDSShapePointer>, precision?: number): Promise<Group>;
        getCompoundShape(inputs: Advanced.Text3D.Text3DModelDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer;
        getCharacterShape(inputs: Advanced.Text3D.Text3DLetterByIndexDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer;
        getCharacterShapes(inputs: Advanced.Text3D.Text3DModelDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer[];
        getCharacterCenterCoordinates(inputs: Advanced.Text3D.Text3DModelDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.Base.Point3[];
        getFaceCutout(inputs: Advanced.Text3D.Text3DModelDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer;
        getAllFacesOfCutout(inputs: Advanced.Text3D.Text3DModelDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer[];
        getCutoutsInsideCharacters(inputs: Advanced.Text3D.Text3DModelDto<Inputs.OCCT.TopoDSShapePointer>): Inputs.OCCT.TopoDSShapePointer[];
        getAdvanceWidth(inputs: Advanced.Text3D.Text3DModelDto<Inputs.OCCT.TopoDSShapePointer>): number;
    }
    declare class DrawComplete extends Draw {
        readonly drawHelper: DrawHelper;
        readonly tag: Tag;
        private readonly advanced;
        readonly context: Context;
        drawAnyAsync<E extends Inputs.Draw.Entity>(inputs: Inputs.Draw.DrawAny<THREEJS.Group, E>): Promise<Inputs.Draw.Drawn<E, THREEJS.Group>>;
        protected drawResolved(inputs: Inputs.Draw.DrawAny<THREEJS.Group>): DrawnEntity;
        protected drawResolvedAsync(inputs: Inputs.Draw.DrawAny<THREEJS.Group>): Promise<DrawnEntity>;
        optionsSimple(inputs: Inputs.Draw.DrawBasicGeometryOptions): Inputs.Draw.DrawBasicGeometryOptions;
        optionsOcctShape(inputs: Inputs.Draw.DrawOcctShapeOptions): Inputs.Draw.DrawOcctShapeOptions;
    }
    declare class ShapeParser {
        static parse<TResult>(obj: unknown, partShapes: Models.OCCT.ShapeWithId<Inputs.OCCT.TopoDSShapePointer>[]): TResult;
    }
    declare class BitByBitBase {
        readonly draw: Draw;
        readonly three: ThreeJS;
        readonly vector: Vector;
        readonly point: Point;
        readonly frame: Frame;
        readonly engineering: Engineering;
        readonly recipes: Recipes;
        readonly io: IoBitByBit;
        readonly line: Line;
        readonly polyline: Polyline;
        readonly mesh: MeshBitByBit;
        readonly occt: OCCTW & OCCT;
        readonly advanced: AdvancedAdv;
        readonly things: ThingsAdv;
        readonly jscad: JSCAD;
        readonly manifold: ManifoldBitByBit;
        readonly ifc: IFCW;
        readonly logic: Logic;
        readonly math: MathBitByBit;
        readonly lists: Lists;
        readonly color: Color;
        readonly text: TextBitByBit;
        readonly dates: Dates;
        readonly json: JSONBitByBit;
        readonly csv: CSVBitByBit;
        readonly verb: Verb;
        readonly tag: Tag;
        readonly time: Time;
        readonly asset: Asset;
    }
    declare const isRunnerContext: boolean;
    declare function mockBitbybitRunnerInputs<T>(inputs: T): T;
    declare function getBitbybitRunnerInputs<T>(): T;
    declare function setBitbybitRunnerResult<T>(result: T): void;
}
