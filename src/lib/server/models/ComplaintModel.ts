import pool from '$lib/server/database';
import type { RowDataPacket, ResultSetHeader } from 'mysql2';
import type { Complaint } from '$lib/types';

export class ComplaintModel {
    static async getDataComplaints(): Promise<Complaint[]> {
        const [rows] = await pool.query<RowDataPacket[]>(`
            SELECT comp.*, s.stall_name, c.canteen_name
            FROM complaints comp
            LEFT JOIN stalls s ON comp.stall_id = s.stall_id
            LEFT JOIN canteens c ON s.canteen_id = c.canteen_id
            ORDER BY comp.complaint_date DESC
        `);
        return rows as Complaint[];
    }

    static async getDataComplaintById(complaintId: number): Promise<Complaint | null> {
        const [rows] = await pool.query<RowDataPacket[]>(`
            SELECT comp.*, s.stall_name, c.canteen_name
            FROM complaints comp
            LEFT JOIN stalls s ON comp.stall_id = s.stall_id
            LEFT JOIN canteens c ON s.canteen_id = c.canteen_id
            WHERE comp.complaint_id = ?
        `, [complaintId]);
        return (rows[0] as Complaint) || null;
    }

    static async createComplaint(stallId: number, category: string, description: string): Promise<number> {
        const complaintDate = new Date();
        const status = 'รอตรวจสอบ';
        const [result] = await pool.query<ResultSetHeader>(
            'INSERT INTO complaints (stall_id, complaint_date, category, description, status) VALUES (?, ?, ?, ?, ?)',
            [stallId, complaintDate, category, description, status]
        );
        return result.insertId;
    }

    static async updateComplaintStatus(complaintId: number, status: string): Promise<void> {
        await pool.query('UPDATE complaints SET status = ? WHERE complaint_id = ?', [status, complaintId]);
    }
}
