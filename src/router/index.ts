const modules = import.meta.glob([
  '../views/index.tsx',
  '../views/**/index.tsx',
  '../views/**/Index.tsx'
]);

let routes = Object.keys(modules).map((key) => {
  let path = key
    .replace('../views', '')
    .replace(/\/index\.tsx$/i, '')
    .replace(/\/Index\.tsx$/i, '');

  if (path === '') path = '/';

  return {
    path,
    component: modules[key]
  };
});

// 默认路由排到最前面
routes = routes.sort(route => (route.path === '/' ? -1 : 1));

export default routes;