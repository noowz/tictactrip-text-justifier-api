export function justifyText(input: string, width: number): string {
	const words = input.replace(/\s+/g, " ").trim().split(" ");
	const lines: string[] = [];

	let line: string[] = [];

	for (const word of words) {
		const lineLength = line.reduce((sum, w) => sum + w.length, 0);

		if (lineLength + line.length + word.length > width) {
			if (line.length === 1) {
				lines.push(line[0]);
			} else {
				const totalChars = line.reduce((sum, w) => sum + w.length, 0);
				const totalSpaces = width - totalChars;
				const gaps = line.length - 1;
				const spacesPerGap = Math.floor(totalSpaces / gaps);

				let extraSpaces = totalSpaces % gaps;
				let justifiedLine = "";

				for (let i = 0; i < line.length; i++) {
					justifiedLine += line[i];

					if (i < gaps) {
						let spaces = spacesPerGap + (extraSpaces > 0 ? 1 : 0);

						justifiedLine += " ".repeat(spaces);

						if (extraSpaces > 0) {
							extraSpaces--;
						};
					};
				};

				lines.push(justifiedLine);
			};

			line = [];
		};

		line.push(word);
	};

	if (line.length > 0) {
		lines.push(line.join(" "));
	};

	return lines.join("\n");
};