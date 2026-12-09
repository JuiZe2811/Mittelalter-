import { generateTexture } from './texgen';

interface Job { name: string; size: number }
self.onmessage = (e: MessageEvent<{ jobs: Job[] }>) => {
  for (const job of e.data.jobs) {
    try {
      const t = generateTexture(job.name, job.size);
      (self as unknown as Worker).postMessage({ name: job.name, tex: t }, [t.albedo.buffer, t.normal.buffer, t.orm.buffer]);
    } catch (err) {
      (self as unknown as Worker).postMessage({ name: job.name, error: String(err) });
    }
  }
};
