export interface HospitalFloor {
  floorid: number;
  blockid: number | null;
  floorname: string;
  maxwards: number | null;
  blockName?: string;
  isActive?: boolean;
}
