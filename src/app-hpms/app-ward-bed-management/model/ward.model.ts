export interface Ward {
  wardid: number;
  floorid: number | null;
  blockId: number | null;
  wardname: string;
  wardtype: number | null;
  chargeperday: number | null;
  maxbeds: number | null;
  isdeleted: boolean | null;
  floorName?: string;
  blockName?: string;
  isActive?: boolean;
}
