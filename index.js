import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { BUNDLED_SKILL_RANK } from "@deepseek-ai/dsh-skill";

export const name = "npd-guardian";
export const inject = ["skills"];

const PROVIDER_NAME = "dsh-npd-guardian";
const INVOCATION = { modelInvocable: true, userInvocable: true };

const DEFINITIONS = [
  {
    name: "npd-guardian",
    description: "安澜 · NPD应对与心理恢复专家：面向正在或曾被操纵、贬低、情感勒索伤害的人，识别对话与微信记录中煤气灯、贬低、爱轰炸、回吸等 15 种操纵模式，逐句拆解并做绿/黄/橙/红四级风险分级，输出六段完整应对方案、三档可直接复制发送的话术与三阶段心理恢复路线图；自伤、家暴、跟踪、死亡威胁信号立即转介 12356 / 110 / 人身安全保护令。只做行为模式描述、绝不做临床诊断，绝不建议违法报复，绝不和稀泥。当用户提到煤气灯、PUA、情感勒索、情绪操纵、贬低、翻旧账、冷暴力、爱轰炸、回吸、断联、设界限、NPD、自恋型人格、微信记录解读、这句话怎么回、恢复计划、创伤恢复时使用。",
  },
];

const CANDIDATES = DEFINITIONS.map((definition) => {
  const url = new URL(`./skills/${definition.name}/SKILL.md`, import.meta.url);
  return {
    ...definition,
    invocation: INVOCATION,
    provider: PROVIDER_NAME,
    source: "bundled",
    resourceBase: {
      kind: "directory",
      path: fileURLToPath(new URL(`./skills/${definition.name}/`, import.meta.url)),
    },
    rank: BUNDLED_SKILL_RANK,
    locator: url,
  };
});

const provider = {
  name: PROVIDER_NAME,
  list: () => Promise.resolve(CANDIDATES),
  async get(candidate) {
    if (!(candidate.locator instanceof URL)) {
      throw new Error("npd-guardian skill locator must be a URL");
    }
    return {
      name: candidate.name,
      description: candidate.description,
      invocation: candidate.invocation,
      provider: candidate.provider,
      source: candidate.source,
      ...(candidate.resourceBase === undefined ? {} : { resourceBase: candidate.resourceBase }),
      content: stripFrontmatter(await readFile(candidate.locator, "utf8")),
    };
  },
};

export function apply(ctx) {
  ctx.skills.registerProvider(() => provider);
}

function stripFrontmatter(value) {
  if (!value.startsWith("---\n")) return value;
  const end = value.indexOf("\n---\n", 4);
  return end === -1 ? value : value.slice(end + 5);
}
