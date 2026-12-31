import * as fs from 'fs';
import * as path from 'path';
import { APP_ID, DEFAULT_TIMEZONE, TERMS_VERSION } from '../src/App';

describe('Sprint 0 Baseline Verification', () => {
  const rootDir = path.resolve(__dirname, '..');

  test('app constants match FreeLane specification', () => {
    expect(APP_ID).toBe('com.freelane.app');
    expect(DEFAULT_TIMEZONE).toBe('Asia/Jerusalem');
    expect(TERMS_VERSION).toBe('1.0');
  });

  test('.project/board.json has valid bilingual schema across Sprints 0-3', () => {
    const boardPath = path.join(rootDir, '.project', 'board.json');
    const raw = fs.readFileSync(boardPath, 'utf8');
    const board = JSON.parse(raw);

    expect(board.project.package_id).toBe('com.freelane.app');
    expect(board.sprints.map((s: { id: string }) => s.id)).toEqual(['S0', 'S1', 'S2', 'S3']);
    expect(board.agents.length).toBe(6);
    expect(board.tickets.length).toBeGreaterThanOrEqual(25);

    for (const ticket of board.tickets) {
      expect(ticket.id).toMatch(/^FL-\d{3}$/);
      expect(typeof ticket.title_en).toBe('string');
      expect(ticket.title_en.length).toBeGreaterThan(3);
      expect(typeof ticket.title_he).toBe('string');
      expect(ticket.title_he.length).toBeGreaterThan(3);
      expect(['Backlog', 'To Do', 'In Progress', 'QA / UAT', 'Done']).toContain(ticket.status);
    }
  });

  test('.gitignore blocks secrets and build artifacts', () => {
    const gitignore = fs.readFileSync(path.join(rootDir, '.gitignore'), 'utf8');
    expect(gitignore).toContain('.env');
    expect(gitignore).toContain('node_modules/');
    expect(gitignore).toContain('*.keystore');
  });
});
