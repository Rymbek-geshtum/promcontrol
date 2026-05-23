import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite"
import path from "path";
import runableAnalyticsPlugin from "./vite/plugins/runable-analytics-plugin";
import honoDevPlugin from "./vite/plugins/hono-dev-plugin";

const root = path.resolve(__dirname, "../..");

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, root, '');
	Object.assign(process.env, env);

	return {
		plugins: [honoDevPlugin(), react(), runableAnalyticsPlugin(), tailwind()],
		resolve: {
			alias: {
				"@": path.resolve(__dirname, "./src/web"),
			},
		},
		server: {
			allowedHosts: true,
			hmr: { overlay: false, }
		},
		build: {
			chunkSizeWarningLimit: 600,
			rollupOptions: {
				output: {
					manualChunks: {
						'vendor-react': ['react', 'react-dom'],
						'vendor-router': ['wouter'],
						'vendor-state': ['zustand'],
						'vendor-icons': ['lucide-react', 'react-icons'],
					'vendor-query': ['@tanstack/react-query'],
					'vendor-ui': ['@radix-ui/react-slot', 'class-variance-authority', 'clsx', 'tailwind-merge'],
					'vendor-runtime': ['@runablehq/website-runtime'],
						'pages-student': [
							'./src/web/pages/student/StudentDashboard',
							'./src/web/pages/student/CourseView',
							'./src/web/pages/student/ExamPage',
							'./src/web/pages/student/CertificatePage',
						],
						'pages-instructor': [
							'./src/web/pages/instructor/InstructorDashboard',
							'./src/web/pages/instructor/CourseBuilder',
							'./src/web/pages/instructor/QuestionBankPage',
							'./src/web/pages/instructor/StudentAnalyticsPage',
						],
						'pages-pdek': [
							'./src/web/pages/pdek/PDEKDashboard',
							'./src/web/pages/pdek/ProtocolPage',
						],
						'pages-admin': [
							'./src/web/pages/admin/AdminDashboard',
							'./src/web/pages/admin/UsersPage',
							'./src/web/pages/admin/RegistryPage',
							'./src/web/pages/admin/ReportsPage',
						],
					},
				},
			},
		},
	};
});
