import { WebPartContext } from '@microsoft/sp-webpart-base';
//import { SPFI } from "@pnp/sp";
export interface ITilesViewProps {
  description: string;
  isDarkTheme: boolean;
  environmentMessage: string;
  hasTeamsContext: boolean;
  userDisplayName: string;
  context: WebPartContext;
  //sp: SPFI; // ✅ add spfi instance
}
