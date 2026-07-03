import { Router } from 'express';
import { getRepository } from 'typeorm';
import { SystemConfig } from '../entity/system-config.entity';

export const adminSystemRouter = Router();

// 获取配置
adminSystemRouter.get('/admin/system/config/:group', async (req, res) => {
  const configs = await getRepository(SystemConfig).find({ where: { group_name: req.params.group } });
  const result: any = {};
  for (const c of configs) { try { result[c.config_key] = JSON.parse(c.config_value); } catch { result[c.config_key] = c.config_value; } }
  res.json({ code: 0, data: result, message: 'ok' });
});

// 保存配置
adminSystemRouter.put('/admin/system/config/:group', async (req, res) => {
  const repo = getRepository(SystemConfig);
  const { configKey, configValue, description } = req.body;
  let config = await repo.findOne({ where: { config_key: configKey } });
  const val = typeof configValue === 'string' ? configValue : JSON.stringify(configValue);
  if (config) { config.config_value = val; }
  else { config = repo.create({ config_key: configKey, config_value: val, group_name: req.params.group, description }); }
  await repo.save(config);
  res.json({ code: 0, data: null, message: '配置已保存' });
});

// 敏感词列表
adminSystemRouter.get('/admin/system/sensitive-words', async (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const pageSize = parseInt(req.query.pageSize as string) || 50;
  const cfg = await getRepository(SystemConfig).findOne({ where: { config_key: 'sensitive_words' } });
  let words: string[] = cfg ? (() => { try { return JSON.parse(cfg.config_value); } catch { return []; } })() : [];
  const total = words.length;
  const list = words.slice((page - 1) * pageSize, page * pageSize);
  res.json({ code: 0, data: { list, total, page, pageSize }, message: 'ok' });
});

// 添加敏感词
adminSystemRouter.post('/admin/system/sensitive-words', async (req, res) => {
  const repo = getRepository(SystemConfig);
  let cfg = await repo.findOne({ where: { config_key: 'sensitive_words' } });
  let words: string[] = cfg ? (() => { try { return JSON.parse(cfg.config_value); } catch { return []; } })() : [];
  if (words.includes(req.body.word)) return res.json({ code: 40010, data: null, message: '已存在' });
  words.push(req.body.word);
  if (cfg) { cfg.config_value = JSON.stringify(words); } else { cfg = repo.create({ config_key: 'sensitive_words', config_value: JSON.stringify(words), group_name: 'sensitive' }); }
  await repo.save(cfg);
  res.json({ code: 0, data: null, message: '添加成功' });
});

// 删除敏感词
adminSystemRouter.delete('/admin/system/sensitive-words', async (req, res) => {
  const word = req.query.word as string;
  const repo = getRepository(SystemConfig);
  let cfg = await repo.findOne({ where: { config_key: 'sensitive_words' } });
  let words: string[] = cfg ? (() => { try { return JSON.parse(cfg.config_value); } catch { return []; } })() : [];
  words = words.filter(w => w !== word);
  if (cfg) cfg.config_value = JSON.stringify(words);
  await repo.save(cfg!);
  res.json({ code: 0, data: null, message: '删除成功' });
});

// 批量导入
adminSystemRouter.post('/admin/system/sensitive-words/import', async (req, res) => {
  const repo = getRepository(SystemConfig);
  let cfg = await repo.findOne({ where: { config_key: 'sensitive_words' } });
  let words: string[] = cfg ? (() => { try { return JSON.parse(cfg.config_value); } catch { return []; } })() : [];
  const newWords = (req.body.words || []).filter((w: string) => !words.includes(w));
  words.push(...newWords);
  if (cfg) { cfg.config_value = JSON.stringify(words); } else { cfg = repo.create({ config_key: 'sensitive_words', config_value: JSON.stringify(words), group_name: 'sensitive' }); }
  await repo.save(cfg);
  res.json({ code: 0, data: { addedCount: newWords.length }, message: `成功导入 ${newWords.length} 个词` });
});
