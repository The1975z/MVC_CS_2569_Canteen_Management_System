import pool from '$lib/server/database';
import type { RowDataPacket } from 'mysql2';
import type { Canteen } from '$lib/types';

export class CanteenModel {
    static async getDataCanteens(): Promise<Canteen[]> {
        const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM canteens ORDER BY canteen_id ASC');
        return rows as Canteen[];
    }

    static async getDataCanteenById(canteenId: number): Promise<Canteen | null> {
        const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM canteens WHERE canteen_id = ?', [canteenId]);
        return (rows[0] as Canteen) || null;
    }
}
