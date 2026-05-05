import { ScrollViewStyleReset } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

/**
 * This file is web-only and used to configure the root HTML for every web page during static rendering.
 * The contents of this function only run in Node.js environments and do not have access to the DOM or browser APIs.
 */
export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="tr" style={{ colorScheme: 'light' }}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <meta name="color-scheme" content="light only" />

        {/* Force light mode globally via CSS */}
        <style dangerouslySetInnerHTML={{ __html: `
          :root {
            color-scheme: light only !important;
          }
          html, body, #root {
            color-scheme: light only !important;
            background-color: #F7F9FC !important;
            color: #2D3748 !important;
          }
          @media (prefers-color-scheme: dark) {
            :root, html, body, #root {
              color-scheme: light only !important;
              background-color: #F7F9FC !important;
              color: #2D3748 !important;
            }
          }
        `}} />

        {/* Using the preload hint ensures the font starts loading before the render blocking stylesheet. */}
        <ScrollViewStyleReset />
      </head>
      <body>{children}</body>
    </html>
  );
}
