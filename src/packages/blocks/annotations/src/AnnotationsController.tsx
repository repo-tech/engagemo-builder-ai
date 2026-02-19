import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import MessageEnum, {
  getName,
} from "../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../framework/src/RunEngine";

export const configJSON = require("./config");

// Customizable Area Start
import type { IHighlight, NewHighlight } from "react-pdf-highlighter";

const parseIdFromHash = () =>
  document.location.hash.slice("#highlight-".length);
const getNextId = () => String(Math.random()).slice(2);

const searchParams = new URLSearchParams(document.location.search);

const initialUrl = searchParams.get("url") || configJSON.PRIMARY_PDF_URL;
// Customizable Area End

export interface Props {
  navigation: any;
  id: string;
  // Customizable Area Start
  tooltipPos:any;
  setShowTooltip:any;
  applyHighlight:any;
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  isHover: boolean;
  url: string;
  highlights: Array<IHighlight>;
  role:string|null;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class AnnotationsController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  // Customizable Area End

  constructor(props: Props) {
    super(props);
    this.receive = this.receive.bind(this);

    this.subScribedMessages = [
      // Customizable Area Start
      // Customizable Area End
    ];

    this.state = {
      // Customizable Area Start
      isHover: false,
      url: initialUrl,
      highlights: [],
      role:""
      // Customizable Area End
    };
    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

    // Customizable Area Start
    // Customizable Area End
  }

  async componentDidMount(): Promise<void> {
    super.componentDidMount();
    // Customizable Area Start
    // window.addEventListener(
    //   "hashchange",
    //   this.scrollToHighlightFromHash,
    //   false
    // );
    this.setState({
      role:window.localStorage.getItem("role"),
    })
    // Customizable Area End
  }

  async receive(from: string, message: Message) {
    // Customizable Area Start
    // Customizable Area End
  }

  // Customizable Area Start
  scrollViewerTo = (highlight: any) => {};

  scrollToHighlightFromHash = () => {
    const highlight = this.getHighlightById(parseIdFromHash());

    if (highlight) {
      this.scrollViewerTo(highlight);
    }
  };

  getHighlightById(id: string) {
    const { highlights } = this.state;

    return highlights.find((highlight) => highlight.id === id);
  }

  addHighlight(highlight: NewHighlight) {
    const { highlights } = this.state;

    console.log("Saving highlight", highlight);

    this.setState({
      highlights: [{ ...highlight, id: getNextId() }, ...highlights],
    });
  }

  updateHighlight(highlightId: string, position: Object, content: Object) {
    console.log("Updating highlight", highlightId, position, content);

    this.setState({
      highlights: this.state.highlights.map((h) => {
        const {
          id,
          position: originalPosition,
          content: originalContent,
          ...rest
        } = h;
        return id === highlightId
          ? {
              id,
              position: { ...originalPosition, ...position },
              content: { ...originalContent, ...content },
              ...rest,
            }
          : h;
      }),
    });
  }
  // Customizable Area End
}
