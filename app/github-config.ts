export const githubLinks = {
  devices: {
    c3: "/404",
    s3: "/404",
    tBeam: "/404",
    t3S3: "/404",
    epd47: "/404",
  },
  resources: {
    projectIndex: "/404",
    arduinoCore: "/404",
    mqttLibrary: "/404",
    loraLibrary: "/404",
    issues: "/404",
  },
  footer: "https://github.com/",
} as const;

export type GithubLinkKey =
  | keyof typeof githubLinks.devices
  | keyof typeof githubLinks.resources;

export function githubHref(key: GithubLinkKey) {
  if (key in githubLinks.devices) {
    return githubLinks.devices[key as keyof typeof githubLinks.devices];
  }
  return githubLinks.resources[key as keyof typeof githubLinks.resources];
}
