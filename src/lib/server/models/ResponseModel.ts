import pool from '$lib/server/database';
import type { RowDataPacket, ResultSetHeader } from 'mysql2';
import type { Response } from '$lib/types';

export class ResponseModel {
    static async getDataResponsesByComplaintId(complaintId: number): Promise<Response[]> {
        const [rows] = await pool.query<RowDataPacket[]>(
            'SELECT * FROM responses WHERE complaint_id = ? ORDER BY response_date ASC',
            [complaintId]
        );
        return rows as Response[];
    }

    static async createResponse(complaintId: number, message: string): Promise<number> {
        const responseDate = new Date();
        const [result] = await pool.query<ResultSetHeader>(
            'INSERT INTO responses (complaint_id, response_date, message) VALUES (?, ?, ?)',
            [complaintId, responseDate, message]
        );
        return result.insertId;
    }
}
