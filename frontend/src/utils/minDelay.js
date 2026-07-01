const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

export async function minDelay(promise, ms = 3000) {
  const [result] = await Promise.all([promise, sleep(ms)]);
  return result;
}
