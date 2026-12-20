import type { KovBoardText } from "@/content/kov-boards";
import { Applications, ApplicationsSize } from "./applications";
import { ChatScreen, ChatScreenSize } from "./chat-screen";
import { Colors, ColorsSize } from "./colors";
import { Construction, ConstructionSize } from "./construction";
import { Cover, CoverSize } from "./cover";
import { DatabaseScreen, DatabaseScreenSize } from "./database-screen";
import { DayToDay, DayToDaySize } from "./day-to-day";
import { HttpScreen, HttpScreenSize } from "./http-screen";
import { Interface, InterfaceSize } from "./interface";
import { Logo, LogoSize } from "./logo";
import { Overview } from "./overview";
import { Screenshots, ScreenshotsSize } from "./screenshots";
import { Sharing, SharingSize } from "./sharing";
import { Type, TypeSize } from "./type";

export { Board } from "./board";
export { Overview };

type Entry = { Component: (props: { t: KovBoardText }) => React.ReactNode; size: { width: number; height: number } };

/** Boards by the ids the page content uses. */
export const boardRegistry: Record<string, Entry> = {
  capa: { Component: Cover, size: CoverSize },
  cores: { Component: Colors, size: ColorsSize },
  tipografia: { Component: Type, size: TypeSize },
  logo: { Component: Logo, size: LogoSize },
  construcao: { Component: Construction, size: ConstructionSize },
  ui: { Component: Interface, size: InterfaceSize },
  prints: { Component: Screenshots, size: ScreenshotsSize },
  aplicacoes: { Component: Applications, size: ApplicationsSize },
  "dia-a-dia": { Component: DayToDay, size: DayToDaySize },
  compartilhar: { Component: Sharing, size: SharingSize },
  conversa: { Component: ChatScreen, size: ChatScreenSize },
  banco: { Component: DatabaseScreen, size: DatabaseScreenSize },
  http: { Component: HttpScreen, size: HttpScreenSize },
};

/** The overview's band of screens in perspective, without its heading. */
export const overviewCrop = { width: 1440, height: 860, top: 540 };
