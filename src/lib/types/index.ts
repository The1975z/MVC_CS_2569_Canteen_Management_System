export interface Canteen {
    canteen_id: number;
    canteen_name: string;
    location: string;
}

export interface Stall {
    stall_id: number;
    stall_name: string;
    canteen_id: number;
    canteen_name?: string;
    complaint_count?: number;
}

export interface Complaint {
    complaint_id: number;
    stall_id: number;
    complaint_date: string;
    category: string;
    description: string;
    status: 'รอตรวจสอบ' | 'ดำเนินการแล้ว';
    stall_name?: string;
    canteen_name?: string;
}

export interface Response {
    response_id: number;
    complaint_id: number;
    response_date: string;
    message: string;
}

export interface Stats {
    totalComplaints: number;
    pendingComplaints: number;
    resolvedComplaints: number;
    totalStalls: number;
    totalCanteens: number;
}
