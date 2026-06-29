export interface ECSJob {
  id: string;
  name: string;
  execute(): void;
  isComplete(): boolean;
}

export class ECSJobManager {
  private jobs = new Map<string, ECSJob>();
  private activeJobs = new Set<string>();

  addJob(job: ECSJob): void {
    this.jobs.set(job.id, job);
  }

  removeJob(jobId: string): void {
    this.jobs.delete(jobId);
    this.activeJobs.delete(jobId);
  }

  executeJob(jobId: string): void {
    const job = this.jobs.get(jobId);
    if (job && !this.activeJobs.has(jobId)) {
      this.activeJobs.add(jobId);
      job.execute();
      if (job.isComplete()) {
        this.activeJobs.delete(jobId);
      }
    }
  }

  executeAll(): void {
    for (const [jobId] of this.jobs.entries()) {
      this.executeJob(jobId);
    }
  }

  getJob(jobId: string): ECSJob | undefined {
    return this.jobs.get(jobId);
  }

  listJobs(): ECSJob[] {
    return Array.from(this.jobs.values());
  }

  clear(): void {
    this.jobs.clear();
    this.activeJobs.clear();
  }
}
