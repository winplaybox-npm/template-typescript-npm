/** Returns a greeting for `name`. Replace this with the package's real API. */
export function greet(name: string): string {
  if (name.trim() === '') throw new TypeError('name must not be empty');
  return `Hello, ${name}!`;
}
