const LANGUAGE_LABELS = {
	gitignore: '.gitignore',
	js: 'JavaScript',
	javascript: 'JavaScript',
	json: 'JSON',
	py: 'Python',
	python: 'Python',
	sh: 'Shell',
	shell: 'Shell',
	yaml: 'YAML',
	yml: 'YAML',
};

function getLanguage(pre) {
	const sourceCode = pre.closest('.sourceCode');
	const explicit = pre.dataset.language || sourceCode?.dataset.language;
	const classLanguage = [...pre.classList, ...(pre.querySelector('code')?.classList ?? [])].find(
		(value) => !['codeblock', 'sourceCode', 'code-wrap'].includes(value),
	);
	const value = String(explicit || classLanguage || '').trim();
	if (value) return LANGUAGE_LABELS[value.toLowerCase()] || value;

	const sample = pre.querySelector('code')?.textContent?.trim() || '';
	if (/^[\[{]/.test(sample)) return 'JSON';
	if (/^(?:---\s*)?[\w.-]+:\s/m.test(sample)) return 'YAML';
	return 'Code sample';
}

function ensureTools(pre) {
	if (pre.dataset.toolsApplied === '1') return;
	pre.dataset.toolsApplied = '1';

	const language = getLanguage(pre);
	const shell = document.createElement('div');
	shell.className = 'code-block-shell';
	shell.dataset.codeLanguage = language;

	const header = document.createElement('div');
	header.className = 'code-block-header';

	const label = document.createElement('span');
	label.className = 'code-language';
	label.textContent = language;

	const wrap = document.createElement('button');
	wrap.type = 'button';
	wrap.className = 'code-tool';
	wrap.dataset.codeAction = 'wrap';
	wrap.setAttribute('aria-label', `Wrap ${language} code`);
	wrap.textContent = 'Wrap';

	const copy = document.createElement('button');
	copy.type = 'button';
	copy.className = 'code-tool';
	copy.dataset.codeAction = 'copy';
	copy.setAttribute('aria-label', `Copy ${language} code`);
	copy.textContent = 'Copy';

	const bar = document.createElement('div');
	bar.className = 'code-tools';
	bar.append(wrap, copy);
	header.append(label, bar);

	pre.parentNode?.insertBefore(shell, pre);
	shell.append(header, pre);
	pre.tabIndex = 0;
	pre.setAttribute('aria-label', `${language} code sample`);

	const syncWrapState = (isWrapped) => {
		wrap.setAttribute('aria-pressed', isWrapped ? 'true' : 'false');
		wrap.textContent = isWrapped ? 'Unwrap' : 'Wrap';
		shell.classList.toggle('is-wrapped', isWrapped);
	};

	pre.classList.add('code-wrap');
	syncWrapState(true);

	wrap.addEventListener('click', () => {
		const isWrapped = pre.classList.toggle('code-wrap');
		syncWrapState(isWrapped);
		if (typeof window.__track === 'function') window.__track('Code: Toggle Wrap', { wrapped: isWrapped });
	});

	copy.addEventListener('click', async () => {
		try {
			const code = pre.querySelector('code');
			const txt = code?.innerText ?? '';
			await navigator.clipboard.writeText(txt);
			copy.textContent = 'Copied';
			setTimeout(() => (copy.textContent = 'Copy'), 900);
			if (typeof window.__track === 'function') window.__track('Code: Copy');
		} catch {
			copy.textContent = 'Failed';
			setTimeout(() => (copy.textContent = 'Copy'), 900);
		}
	});
}

for (const pre of document.querySelectorAll('.paper-content pre')) {
	ensureTools(pre);
}
