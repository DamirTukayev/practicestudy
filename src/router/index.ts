import { createRouter, createWebHistory } from "vue-router";

const routes = [
    { path: "/", name: "home", component: () => import("@/pages/HomePage.vue") },
    { path: "/documents", name: "documents", component: () => import("@/pages/Documents/DocumentsPage.vue") },
    { path: "/status", name: "status", component: () => import("@/pages/Documents/StatusPage.vue") },
    { path: "/validation", name: "validation", component: () => import("@/pages/Documents/ValidationPage.vue") },
    { path: "/chat", name: "chat", component: () => import("@/pages/Consultation/ChatPage.vue") },
    { path: "/voice", name: "voice", component: () => import("@/pages/Consultation/VoicePage.vue"), },
    {
        path: "/stats/applications",
        name: "StatsApplications",
        component: () => import("@/pages/Stats/StatsApplicationsPage.vue"),
    },
    {
        path: "/stats/majors",
        name: "StatsMajors",
        component: () => import("@/pages/Stats/StatsMajorsPage.vue"),
    },
    {
        path: "/stats/years",
        name: "StatsYears",
        component: () => import("@/pages/Stats/StatsYearsPage.vue"),
    },
    {
        path: "/rules",
        name: "AdmissionRules",
        component: () => import("@/pages/Admission/AdmissionRulesPage.vue"),
    },
    {
        path: "/match",
        name: "AdmissionMatch",
        component: () => import("@/pages/Admission/AdmissionMatchPage.vue"),
    },
    {
        path: "/compare",
        name: "AdmissionCompare",
        component: () => import("@/pages/Admission/AdmissionComparePage.vue"),
    },
    {
        path: "/telegram",
        name: "Telegram",
        component: () => import("@/pages/Integrations/TelegramPage.vue"),
    },
    {
        path: "/whatsapp",
        name: "WhatsApp",
        component: () => import("@/pages/Integrations/WhatsAppPage.vue"),
    },
    { path: "/goals", name: "goals", component: () => import("@/pages/System/GoalsPage.vue"), },
    { path: "/audience", name: "audience", component: () => import("@/pages/System/AudiencePage.vue"), },
    { path: "/performance", name: "performance", component: () => import("@/pages/System/PerformancePage.vue"), },
    { path: "/security", name: "security", component: () => import("@/pages/System/SecurityPage.vue"), },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
