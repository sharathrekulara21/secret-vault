import { connectDatabase } from "./config/database.js";
import app from "./app.js";
import { env } from "./config/env.js";

async function bootstrap() {
	try {
		await connectDatabase();

		app.listen(env.PORT, () => {
			console.log(`🚀 Server running on port ${env.PORT}`);
		});
	} catch (error) {
		console.error("Failed to start application:", error);
		process.exitCode = 1;
	}
}

void bootstrap();
