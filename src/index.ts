import { PluginDefinition } from "@yaakapp/api";

export const plugin: PluginDefinition = {
  themes: [
    {
      id: "vscode-dark-modern",
      label: "VS Code Dark Modern",
      dark: true,
      base: {
        surface: "#1f1f1f",
        surfaceHighlight: "#2a2d2e",
        surfaceActive: "#37373d",
        text: "#cccccc",
        textSubtle: "#9d9d9d",
        textSubtlest: "#6e7681",
        border: "#3c3c3c",
        borderSubtle: "#2b2b2b",
        borderFocus: "#0078d4",
        shadow: "rgba(0, 0, 0, 0.36)",
        backdrop: "rgba(0, 0, 0, 0.5)",
        selection: "#264f78",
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
        menu: {
          surface: "#1f1f1f",
          surfaceHighlight: "#0078d4",
          border: "#454545",
        },
        toast: {
          surface: "#202020",
          border: "#2b2b2b",
        },
        banner: {
          surface: "#1f1f1f",
          border: "#2b2b2b",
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
        editor: {
          surface: "#1f1f1f",
        },
        urlBar: {
          surface: "#313131",
          border: "#3c3c3c",
        },
        input: {
          surface: "#313131",
          border: "#3c3c3c",
          textSubtle: "#989898",
        },
        templateTag: {
          surface: "#313131",
          text: "#9cdcfe",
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
