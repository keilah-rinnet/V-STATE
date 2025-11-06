To add an image into the project so it appears on the site:

1) Copy the file from your Downloads folder into the project's `images` directory. Example:
   C:\Users\HP\Downloads\my-image.jpg
   -> C:\Users\HP\V STATE\images\my-image.jpg

2) Reference the image from your HTML using a relative path. Example:
   <img src="images/my-image.jpg" alt="Description" />

3) Reload `Index.html` (use Ctrl+F5 to force-refresh if the image doesn't update).

Existing example in this folder:
 - `pexels-achraf-borkadi-440724799-20445877.jpg`

Added / expected image filenames (mentioned by you):
 - `property1.jpg`
 - `property2.jpg`
 - `property3.jpg`

Example markup you can copy into `Index.html` to show these images:
  <img src="images/property1.jpg" alt="Property 1" />
  <img src="images/property2.jpg" alt="Property 2" />
  <img src="images/property3.jpg" alt="Property 3" />

Status note (checked locally):
 - When I listed the `images` folder just now, I found `pexels-achraf-borkadi-440724799-20445877.jpg` and this README.
 - The files `property1.jpg`, `property2.jpg`, and `property3.jpg` were NOT present in the `images` folder at that time.

If you already copied them somewhere else, move them into `images/` (preserve the filenames), or tell me and I can create small placeholder JPGs named `property1.jpg`, `property2.jpg`, `property3.jpg` for testing.

Troubleshooting:
 - If an image doesn't appear, check the browser console for a 404 and make sure the `src` path matches the filename exactly (case-insensitive on Windows, but consistent naming helps when deploying).
 - If you're editing in an editor with a live server, make sure the server is serving from the project root.

If you'd like, I can also:
 - Insert the `<img>` tags into `Index.html` for you, or
 - Create small placeholder JPGs in `images/` so you can see the layout immediately.
  Tell me which option you prefer.
