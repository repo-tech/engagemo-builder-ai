// import * as fabric from 'fabric';
import { fabric } from 'fabric';
declare module 'fabric' {
  namespace fabric {
    export class EraserBrush extends fabric.PencilBrush {
      type: string;
      inverted: boolean;
      _isErasing: boolean;
      _isErasable(object: fabric.Object): boolean;
      // _prepareCollectionTraversal(
      //   collection: fabric.Col,
      //   ctx: CanvasRenderingContext2D,
      //   restorationContext: { visibility: fabric.Object[], eraser: fabric.Object[], collection: fabric.Object[] }
      // ): void;
      preparePattern(): void;
      _setBrushStyles(ctx: CanvasRenderingContext2D): void;
      _saveAndTransform(ctx: CanvasRenderingContext2D): void;
      needsFullRender(): boolean;
      onMouseDown(pointer: fabric.Point, options: fabric.IEvent): void;
      _render(): void;
      // createPath(pathData: (string | number)[][]): fabric.Path;
      applyClipPathToPath(path: fabric.Path, clipPath: fabric.Object, clipPathContainerTransformMatrix: number[]): fabric.Path;
      clonePathWithClipPath(path: fabric.Path, object: fabric.Object, callback: (path: fabric.Path) => void): void;
      _addPathToObjectEraser(obj: fabric.Object, path: fabric.Path): void;
      applyEraserToCanvas(path: fabric.Path): { [key: string]: fabric.Object };
      _finalizeAndAddPath(): void;
    }
  }
}