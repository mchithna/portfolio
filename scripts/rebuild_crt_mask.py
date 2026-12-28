from PIL import Image
import cv2
import numpy as np

LIGHT = r"E:\Projects\portfolio\public\retro\crt-blank-light.jpg"
DARK = r"E:\Projects\portfolio\public\retro\crt-blank-dark.jpg"
MASK = r"E:\Projects\portfolio\public\retro\crt-screen-mask.png"
PREVIEW_LIGHT = r"E:\Projects\portfolio\scripts\crt-mask-preview-light.jpg"
PREVIEW_DARK = r"E:\Projects\portfolio\scripts\crt-mask-preview-dark.jpg"


def glass_mask(photo_path: str) -> np.ndarray:
    bgr = cv2.imread(photo_path)
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    dark = (gray < 92).astype(np.uint8) * 255
    _, labels, stats, _ = cv2.connectedComponentsWithStats(dark, 8)
    label = int(labels[300, 325])
    glass = np.where(labels == label, 255, 0).astype(np.uint8)
    glass = cv2.morphologyEx(glass, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    # Cover the dark glass rim so the feather lands on the beige bezel.
    glass = cv2.dilate(glass, np.ones((3, 3), np.uint8), iterations=2)
    return glass


def smooth_alpha(binary: np.ndarray) -> np.ndarray:
    scale = 4
    big = cv2.resize(
        binary,
        (binary.shape[1] * scale, binary.shape[0] * scale),
        interpolation=cv2.INTER_NEAREST,
    )
    contours, _ = cv2.findContours(big, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    contour = max(contours, key=cv2.contourArea)
    epsilon = 0.0012 * cv2.arcLength(contour, True)
    smooth = cv2.approxPolyDP(contour, epsilon, True)
    canvas = np.zeros_like(big)
    cv2.fillPoly(canvas, [smooth], 255)
    canvas = cv2.GaussianBlur(canvas, (0, 0), 1.6)
    alpha = cv2.resize(
        canvas,
        (binary.shape[1], binary.shape[0]),
        interpolation=cv2.INTER_AREA,
    )
    return alpha


def composite(photo_path: str, alpha: np.ndarray, out_path: str) -> None:
    photo = np.array(Image.open(photo_path).convert("RGB")).astype(np.float32)
    a = (alpha.astype(np.float32) / 255.0)[..., None]
    teal = np.zeros_like(photo)
    teal[..., 0] = 46
    teal[..., 1] = 148
    teal[..., 2] = 146
    # taskbar band
    ys, xs = np.where(alpha > 20)
    y0, y1 = int(ys.min()), int(ys.max())
    band = y0 + int((y1 - y0) * 0.88)
    teal[band : y1 + 1, :, 0] = 232
    teal[band : y1 + 1, :, 1] = 226
    teal[band : y1 + 1, :, 2] = 214
    out = photo * (1 - a) + teal * a
    Image.fromarray(out.astype(np.uint8)).save(out_path, quality=92)


def main() -> None:
    glass = glass_mask(LIGHT)
    alpha = smooth_alpha(glass)
    rgba = np.zeros((alpha.shape[0], alpha.shape[1], 4), np.uint8)
    rgba[..., 0:3] = 255
    rgba[..., 3] = alpha
    Image.fromarray(rgba, "RGBA").save(MASK, optimize=True)
    ys, xs = np.where(alpha > 20)
    print(
        "mask bbox",
        int(xs.min()),
        int(ys.min()),
        int(xs.max()),
        int(ys.max()),
        "size",
        alpha.shape[1],
        alpha.shape[0],
    )
    print(
        "pct",
        xs.min() / alpha.shape[1],
        ys.min() / alpha.shape[0],
        (xs.max() - xs.min() + 1) / alpha.shape[1],
        (ys.max() - ys.min() + 1) / alpha.shape[0],
    )
    composite(LIGHT, alpha, PREVIEW_LIGHT)
    composite(DARK, alpha, PREVIEW_DARK)


if __name__ == "__main__":
    main()
