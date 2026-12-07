import { PluginDefinition } from "@yaakapp/api";

export const plugin: PluginDefinition = {
  themes: [
    {
      id: "vscode-dark-modern",
      label: "VS Code Dark Modern",
      dark: true,
      base: {
        surface: "#1f1f1f",
        text: "#cccccc",
        textSubtle: "#9d9d9d",
        textSubtlest: "#6e7681",
        primary: "#4daafc",
        secondary: "#9d9d9d",
        info: "#569cd6",
        success: "#4ec9b0",
        notice: "#dcdcaa",
        warning: "#ce9178",
        danger: "#f85149",
      },
      components: {
        dialog: {
          surface: "#202020",
          border: "#454545",
        },
        sidebar: {
          surface: "#181818",
          border: "#2b2b2b",
        },
        appHeader: {
          surface: "#181818",
          border: "#2b2b2b",
        },
        responsePane: {
          surface: "#181818",
          border: "#2b2b2b",
        },
        button: {
          primary: "#0078d4",
          secondary: "#313131",
          info: "#3794ff",
          success: "#2ea043",
          notice: "#cca700",
          warning: "#cc6633",
          danger: "#f85149",
        },
      },
    },
  ],
};
