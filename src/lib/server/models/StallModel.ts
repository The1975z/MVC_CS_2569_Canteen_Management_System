import pool from '$lib/server/database';
import type { RowDataPacket } from 'mysql2';
import type { Stall } from '$lib/types';

export class StallModel {
    static async getDataStalls(): Promise<Stall[]> {
        const [rows] = await pool.query<RowDataPacket[]>(`
            SELECT s.*, c.canteen_name,
                   COUNT(comp.complaint_id) AS complaint_count
            FROM stalls s
            LEFT JOIN canteens c ON s.canteen_id = c.canteen_id
            LEFT JOIN complaints comp ON s.stall_id = comp.stall_id
            GROUP BY s.stall_id
            ORDER BY s.stall_id ASC
        `);
        return rows as Stall[];
    }

    static async getDataStallById(stallId: number): Promise<Stall | null> {
        const [rows] = await pool.query<RowDataPacket[]>(`
            SELECT s.*, c.canteen_name
            FROM stalls s
            LEFT JOIN canteens c ON s.canteen_id = c.canteen_id
            WHERE s.stall_id = ?
        `, [stallId]);
        return (rows[0] as Stall) || null;
    }

    static async getDataStallsByCanteenId(canteenId: number): Promise<Stall[]> {
        const [rows] = await pool.query<RowDataPacket[]>(`
            SELECT s.*, COUNT(comp.complaint_id) AS complaint_count
            FROM stalls s
            LEFT JOIN complaints comp ON s.stall_id = comp.stall_id
            WHERE s.canteen_id = ?
            GROUP BY s.stall_id
            ORDER BY s.stall_id ASC
        `, [canteenId]);
        return rows as Stall[];
    }
}
