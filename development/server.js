import {join} from 'path';
import express from 'express';
import Bundler from 'parcel-bundler';

const outDir = join(__dirname, '..', 'dist');

const DEV_APPS = {
  'permission-settings': {
    port: 1234,
    entry: 'index.html',
  },
  dashboard: {
    port: 1235,
    entry: 'index.dev.html',
  },
  'no-account-app': {
    port: 1236,
    entry: 'index.html',
  },
  'data-upload': {
    port: 1237,
    entry: 'index.dev.html',
  },
};

const options = {
  outDir, // The out directory to put the build files in, defaults to dist
  outFile: 'index.html', // The name of the outputFile
  publicUrl: '/', // The url to serve on, defaults to '/'
  watch: true, // Whether to watch the files and rebuild them on change, defaults to process.env.NODE_ENV !== 'production'
  cache: true, // Enabled or disables caching, defaults to true
  cacheDir: join(__dirname, '..', '.cache'), // The directory cache gets put in, defaults to .cache
  contentHash: false, // Disable content hash from being included on the filename
  minify: false, // Minify files, enabled if process.env.NODE_ENV === 'production'
  target: 'browser', // Browser/node/electron, defaults to browser
  logLevel: 3, // 5 = save everything to a file, 4 = like 3, but with timestamps and additionally log http requests to dev server, 3 = log info, warnings & errors, 2 = log warnings & errors, 1 = log errors
  hmr: false, // Enable or disable HMR while watching
  hmrPort: 0, // The port the HMR socket runs on, defaults to a random free port (0 in node.js resolves to a random free port)
  sourceMaps: true, // Enable or disable sourcemaps, defaults to enabled (minified builds currently always create sourcemaps)
  hmrHostname: '', // A hostname for hot module reload, default to ''
  autoInstall: false, // Enable or disable auto install of missing dependencies found during bundling
};

const entryFiles = Object.entries(DEV_APPS).map(([appName, {entry}]) =>
  join(__dirname, '..', 'packages', appName, 'src', entry),
);
const bundler = new Bundler(entryFiles, options);

bundler.bundle().then(() => {
  Object.entries(DEV_APPS).forEach(([appName, {port, entry}]) => {
    const app = express();
    app.use(
      express.static(outDir, {
        index: [`${appName}/src/${entry}`],
        maxAge: '0',
      }),
    );
    app.use('*', (req, res) => {
      res.sendFile(join(outDir, appName, 'src', entry));
    });

    app.listen(port, () => {
      // eslint-disable-next-line no-console
      console.info(
        `Dev server for ${appName} listening on: http://localhost:${port}`,
      );
    });
  });
});
