export function plistDocument(
	label: string,
	args: string[],
	options: {
		keepAlive?: boolean;
		runAtLoad?: boolean;
		startInterval?: number;
		calendar?: Record<'Weekday' | 'Hour' | 'Minute', number>;
		stdout: string;
		stderr: string;
		workingDirectory: string;
	},
) {
	const argXml = args.map(arg => `		<string>${escapeXml(arg)}</string>`).join('\n');
	const calendarXml = options.calendar
		? `\t<key>StartCalendarInterval</key>\n\t<dict>\n${Object.entries(options.calendar)
				.map(([key, value]) => `\t\t<key>${key}</key>\n\t\t<integer>${value}</integer>\n`)
				.join('')}\t</dict>\n`
		: '';
	return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>Label</key>
	<string>${escapeXml(label)}</string>
	<key>ProgramArguments</key>
	<array>
${argXml}
	</array>
	<key>RunAtLoad</key>
	<${options.runAtLoad === false ? 'false' : 'true'}/>
${options.keepAlive ? '\t<key>KeepAlive</key>\n\t<true/>\n' : ''}${options.startInterval ? `\t<key>StartInterval</key>\n\t<integer>${options.startInterval}</integer>\n` : ''}${calendarXml}	<key>WorkingDirectory</key>
	<string>${escapeXml(options.workingDirectory)}</string>
	<key>StandardOutPath</key>
	<string>${escapeXml(options.stdout)}</string>
	<key>StandardErrorPath</key>
	<string>${escapeXml(options.stderr)}</string>
</dict>
</plist>
`;
}

function escapeXml(value: string) {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}
