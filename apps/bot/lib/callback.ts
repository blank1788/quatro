export function callback(prefix: string, ...params: (string | number)[]) {
  return [prefix, ...params].join(":");
}

export function parseCallback(data: string) {
  const [prefix, ...params] = data.split(":");

  return {
    params,
    prefix,
  };
}
