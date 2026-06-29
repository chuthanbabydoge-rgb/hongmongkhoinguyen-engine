export interface Contact {
  position: [number, number, number];
  normal: [number, number, number];
  penetration: number;
  impulse: number;
}

export class ContactBuilder {
  private contact: Partial<Contact> = {
    position: [0, 0, 0],
    normal: [0, 1, 0],
    penetration: 0,
    impulse: 0
  };

  setPosition(position: [number, number, number]): this {
    this.contact.position = position;
    return this;
  }

  setNormal(normal: [number, number, number]): this {
    this.contact.normal = normal;
    return this;
  }

  setPenetration(penetration: number): this {
    this.contact.penetration = penetration;
    return this;
  }

  setImpulse(impulse: number): this {
    this.contact.impulse = impulse;
    return this;
  }

  build(): Contact {
    return {
      position: this.contact.position!,
      normal: this.contact.normal!,
      penetration: this.contact.penetration!,
      impulse: this.contact.impulse!
    };
  }
}
