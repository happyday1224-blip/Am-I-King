import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  appName: "am-i-king", // 앱인토스 콘솔에 등록한 appName과 동일하게 맞춰주세요.
  brand: {
    displayName: "내가 왕이 될 상인가", // 콘솔에 등록한 앱 이름과 동일하게 수정해주세요.
    primaryColor: "#6D4AFF", // 앱의 기본 색상이에요. 원하는 색상으로 바꿔주세요.
    icon: "https://static.toss.im/appsintoss/11973/66dff330-7924-4705-8402-07bddcb68710.png", // 콘솔의 앱 정보에서 업로드한 아이콘 이미지 URL을 넣어주세요.
  },
  web: {
    host: "localhost",
    port: 5173,
    commands: {
      dev: "vite dev",
      build: "vite build",
    },
  },
  // 얼굴 사진을 촬영/선택해서 관상을 분석하는 기능에 필요한 권한이에요.
  permissions: [
    {
      name: "camera",
      access: "access",
    },
    {
      name: "photos",
      access: "read",
    },
  ],
  outdir: "dist",
});
