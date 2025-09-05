import tailwindcss from '@tailwindcss/vite';
import { createServer } from 'vite';
import solid from 'vite-plugin-solid';
import tsconfigPaths from 'vite-tsconfig-paths';

const server = await createServer({
  plugins: [
    tsconfigPaths(),
    solid(),
    tailwindcss(),
  ],
  server: {
    port: 3001,
  },
  // Add a minimal index.html to prevent a different Vite error
  root: __dirname,
});

await server.listen();
server.printUrls();
