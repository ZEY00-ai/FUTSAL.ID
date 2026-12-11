export const delay = (data, ms = 350) =>
  new Promise((resolve) => setTimeout(() => resolve(data), ms))