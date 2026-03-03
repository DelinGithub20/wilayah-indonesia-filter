export interface Region {
    id: number;
    name: string;
    province_id: number;
    regency_id: number;
}

export interface AllData {
    provinces: Region[];
    regencies: Region[];
    districts: Region[];
}