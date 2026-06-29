export enum CurveType {
  Linear = "linear",
  Quadratic = "quadratic",
  Exponential = "exponential",
  Logarithmic = "logarithmic",
  Sigmoid = "sigmoid",
  Custom = "custom"
}

export class UtilityCurve {
  type: CurveType;
  slope: number;
  exponent: number;
  offset: number;
  min: number;
  max: number;

  constructor(type: CurveType = CurveType.Linear, slope: number = 1, exponent: number = 2, offset: number = 0, min: number = 0, max: number = 1) {
    this.type = type;
    this.slope = slope;
    this.exponent = exponent;
    this.offset = offset;
    this.min = min;
    this.max = max;
  }

  evaluate(value: number): number {
    const clampedValue = Math.max(this.min, Math.min(this.max, value));
    const normalizedValue = (clampedValue - this.min) / (this.max - this.min);

    let result: number;
    switch (this.type) {
      case CurveType.Linear:
        result = this.slope * normalizedValue + this.offset;
        break;
      case CurveType.Quadratic:
        result = this.slope * Math.pow(normalizedValue, this.exponent) + this.offset;
        break;
      case CurveType.Exponential:
        result = this.slope * Math.exp(normalizedValue * this.exponent) + this.offset;
        break;
      case CurveType.Logarithmic:
        result = this.slope * Math.log1p(normalizedValue * this.exponent) + this.offset;
        break;
      case CurveType.Sigmoid:
        result = this.slope * (1 / (1 + Math.exp(-this.exponent * (normalizedValue - 0.5)))) + this.offset;
        break;
      default:
        result = normalizedValue;
    }

    return Math.max(0, Math.min(1, result));
  }

  setType(type: CurveType): void {
    this.type = type;
  }

  getType(): CurveType {
    return this.type;
  }

  setSlope(slope: number): void {
    this.slope = slope;
  }

  getSlope(): number {
    return this.slope;
  }

  setExponent(exponent: number): void {
    this.exponent = exponent;
  }

  getExponent(): number {
    return this.exponent;
  }

  setOffset(offset: number): void {
    this.offset = offset;
  }

  getOffset(): number {
    return this.offset;
  }

  setMin(min: number): void {
    this.min = min;
  }

  getMin(): number {
    return this.min;
  }

  setMax(max: number): void {
    this.max = max;
  }

  getMax(): number {
    return this.max;
  }

  clone(): UtilityCurve {
    return new UtilityCurve(this.type, this.slope, this.exponent, this.offset, this.min, this.max);
  }
}
