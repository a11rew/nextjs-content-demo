
export default {
  reactStrictMode: true,
  // content/ is read with fs at request time; tracing cannot see a computed path.
  outputFileTracingIncludes: { "/*": ["./content/**"] },
};
