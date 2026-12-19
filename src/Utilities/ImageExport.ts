import { toBlob } from "html-to-image";

/** Renders an element to a PNG image at twice the screen resolution. */
const renderPng = async (element: HTMLElement) => {
    const blob = await toBlob(element, { pixelRatio: 2 });
    if (!blob) {
        throw new Error("The image could not be rendered.");
    }
    return blob;
};

/** Renders an element to a PNG image and downloads it with the given file name. */
const downloadPng = async (element: HTMLElement, fileName: string) => {
    const url = URL.createObjectURL(await renderPng(element));
    try {
        const link = document.createElement("a");
        link.href = url;
        link.download = fileName;
        link.click();
    } finally {
        // Give the browser time to start the download before the URL is released.
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
};

/** Gets a value indicating whether the browser can copy images to the clipboard. */
const canCopyImage = () =>
    typeof ClipboardItem !== "undefined" && typeof navigator !== "undefined" && !!navigator.clipboard?.write;

/**
 * Renders an element to a PNG image and copies it to the clipboard. The image is passed as a promise so that Safari
 * still treats the copy as part of the user's click.
 */
const copyPng = (element: HTMLElement) =>
    navigator.clipboard.write([new ClipboardItem({ "image/png": renderPng(element) })]);

/** Gets the file name of an inscription image, e.g. `maya-13.0.0.0.0.png`. */
const inscriptionFileName = (longCount: string) => `maya-${longCount}.png`;

export { canCopyImage, copyPng, downloadPng, inscriptionFileName, renderPng };
