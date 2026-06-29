export class InterestGroup {
  id: string;
  members: Set<string>;
  radius: number;
  center: { x: number; y: number; z: number };

  constructor(id: string, radius: number, center: { x: number; y: number; z: number }) {
    this.id = id;
    this.members = new Set();
    this.radius = radius;
    this.center = center;
  }

  addMember(memberId: string): void {
    this.members.add(memberId);
  }

  removeMember(memberId: string): void {
    this.members.delete(memberId);
  }

  hasMember(memberId: string): boolean {
    return this.members.has(memberId);
  }

  getMembers(): string[] {
    return Array.from(this.members);
  }

  getMemberCount(): number {
    return this.members.size;
  }

  setRadius(radius: number): void {
    this.radius = radius;
  }

  getRadius(): number {
    return this.radius;
  }

  setCenter(center: { x: number; y: number; z: number }): void {
    this.center = center;
  }

  getCenter(): { x: number; y: number; z: number } {
    return { ...this.center };
  }

  isInGroup(position: { x: number; y: number; z: number }): boolean {
    const dx = position.x - this.center.x;
    const dy = position.y - this.center.y;
    const dz = position.z - this.center.z;
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
    return distance <= this.radius;
  }

  clear(): void {
    this.members.clear();
  }

  clone(): InterestGroup {
    const group = new InterestGroup(this.id, this.radius, this.center);
    this.members.forEach((member) => group.addMember(member));
    return group;
  }
}
