import {
  createPool,
  type Pool,
  type PoolOptions,
  type ResultSetHeader,
  type RowDataPacket,
} from 'mysql2/promise';

export type MySqlValue = string | number | boolean | Date | Buffer | null;
export type MySqlRecord = Record<string, MySqlValue>;

export class MySqlDatabase {
  private readonly pool: Pool;

  constructor(options: PoolOptions) {
    this.pool = createPool(options);
  }

  static fromEnv(): MySqlDatabase {
    const requiredEnv = (name: string): string => {
      const value = process.env[name];
      if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
      }
      return value;
    };

    const portValue = process.env.MYSQL_PORT;
    const port = portValue === undefined ? 3306 : Number(portValue);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error('MYSQL_PORT must be an integer between 1 and 65535');
    }

    return new MySqlDatabase({
      host: requiredEnv('MYSQL_HOST'),
      user: requiredEnv('MYSQL_USER'),
      password: requiredEnv('MYSQL_PASSWORD'),
      database: requiredEnv('MYSQL_DATABASE'),
      port,
      waitForConnections: true,
      connectionLimit: 10,
    });
  }

  async connect(): Promise<void> {
    const connection = await this.pool.getConnection();
    connection.release();
  }

  async create(table: string, data: MySqlRecord): Promise<ResultSetHeader> {
    const entries = this.requireEntries(data, 'create');
    const columns = entries.map(([column]) => this.quoteIdentifier(column)).join(', ');
    const placeholders = entries.map(() => '?').join(', ');
    const values = entries.map(([, value]) => value);

    const [result] = await this.pool.execute<ResultSetHeader>(
      `INSERT INTO ${this.quoteIdentifier(table)} (${columns}) VALUES (${placeholders})`,
      values,
    );
    return result;
  }

  async read<T extends RowDataPacket = RowDataPacket>(
    table: string,
    id: MySqlValue,
    idColumn = 'id',
  ): Promise<T | null> {
    const [rows] = await this.pool.execute<T[]>(
      `SELECT * FROM ${this.quoteIdentifier(table)} WHERE ${this.quoteIdentifier(idColumn)} = ? LIMIT 1`,
      [id],
    );
    return rows[0] ?? null;
  }

  async readAll<T extends RowDataPacket = RowDataPacket>(
    table: string,
    conditions?: MySqlRecord,
  ): Promise<T[]> {
    const entries = conditions ? Object.entries(conditions) : [];
    const whereClause = entries.length
      ? ` WHERE ${entries.map(([column]) => `${this.quoteIdentifier(column)} = ?`).join(' AND ')}`
      : '';
    const values = entries.map(([, value]) => value);

    const [rows] = await this.pool.execute<T[]>(
      `SELECT * FROM ${this.quoteIdentifier(table)}${whereClause}`,
      values,
    );
    return rows;
  }

  async update(
    table: string,
    id: MySqlValue,
    data: MySqlRecord,
    idColumn = 'id',
  ): Promise<ResultSetHeader> {
    const entries = this.requireEntries(data, 'update');
    const assignments = entries
      .map(([column]) => `${this.quoteIdentifier(column)} = ?`)
      .join(', ');
    const values = entries.map(([, value]) => value);

    const [result] = await this.pool.execute<ResultSetHeader>(
      `UPDATE ${this.quoteIdentifier(table)} SET ${assignments} WHERE ${this.quoteIdentifier(idColumn)} = ?`,
      [...values, id],
    );
    return result;
  }

  async delete(
    table: string,
    id: MySqlValue,
    idColumn = 'id',
  ): Promise<ResultSetHeader> {
    const [result] = await this.pool.execute<ResultSetHeader>(
      `DELETE FROM ${this.quoteIdentifier(table)} WHERE ${this.quoteIdentifier(idColumn)} = ?`,
      [id],
    );
    return result;
  }

  async close(): Promise<void> {
    await this.pool.end();
  }

  private requireEntries(data: MySqlRecord, operation: string): [string, MySqlValue][] {
    const entries = Object.entries(data);
    if (entries.length === 0) {
      throw new Error(`Cannot ${operation} a row with no values`);
    }
    return entries;
  }

  private quoteIdentifier(identifier: string): string {
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(identifier)) {
      throw new Error(`Invalid MySQL identifier: ${identifier}`);
    }
    return `\`${identifier}\``;
  }
}
