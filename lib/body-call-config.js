// ACP selects a fixed model tier and rejects explicit token limits.
export function bodyCallConfig(provider, model, maxTokens) {
  return provider === 'antigravity-acp' ? { provider, model } : { provider, model, maxTokens };
}
