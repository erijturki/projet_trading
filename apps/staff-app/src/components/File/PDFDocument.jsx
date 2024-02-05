import PanToolIcon from "@material-ui/icons/PanTool";
import TextRotationNoneIcon from "@material-ui/icons/TextRotationNone";
import { makeStyles } from "@material-ui/styles";
import { Viewer, Worker } from "@react-pdf-viewer/core";
import {
  SelectionMode,
  selectionModePlugin,
} from "@react-pdf-viewer/selection-mode";
import clsx from "clsx";
import React from "react";

// Plugins
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";

// Import styles
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";

const useStyles = makeStyles(() => ({
  toolbar: {
    display: "flex",
    alignItems: "center",
  },
}));

function PDFDocument({ url }) {
  const classes = useStyles();
  const [sMode, setSelectionMode] = React.useState(SelectionMode.Text);
  const selectionModePluginInstance = selectionModePlugin({
    selectionMode: sMode,
  });
  const { SwitchSelectionMode } = selectionModePluginInstance;

  const renderToolbar = (Toolbar) => {
    return (
      <Toolbar>
        {(slots) => {
          const {
            CurrentPageInput,
            EnterFullScreen,
            GoToNextPage,
            GoToPreviousPage,
            NumberOfPages,
            ShowSearchPopover,
            Zoom,
            ZoomIn,
            ZoomOut,
          } = slots;

          return (
            <div className={classes.toolbar}>
              <div>
                <ShowSearchPopover />
              </div>
              <div>
                <ZoomOut />
              </div>
              <div>
                <Zoom />
              </div>
              <div>
                <ZoomIn />
              </div>
              <div style={{ marginLeft: "auto" }}>
                <GoToPreviousPage />
              </div>
              <div className="flex gap-8">
                <CurrentPageInput /> / <NumberOfPages />
              </div>
              <div>
                <GoToNextPage />
              </div>
              <div style={{ marginLeft: "auto" }}>
                <EnterFullScreen />
              </div>
              <div onClick={() => setSelectionMode(SelectionMode.Hand)}>
                <SwitchSelectionMode mode={SelectionMode.Hand}>
                  {(props) => (
                    <button
                      onClick={props.onClick}
                      className={clsx("rpv-core__minimal-button sbutn", {
                        "rpv-core__minimal-button--selected":
                          sMode === SelectionMode.Hand,
                      })}
                    >
                      <PanToolIcon fontSize="small" />
                    </button>
                  )}
                </SwitchSelectionMode>
              </div>
              <div onClick={() => setSelectionMode(SelectionMode.Text)}>
                <SwitchSelectionMode mode={SelectionMode.Text}>
                  {(props) => (
                    <button
                      onClick={props.onClick}
                      className={clsx("rpv-core__minimal-button sbutn", {
                        "rpv-core__minimal-button--selected":
                          sMode === SelectionMode.Text,
                      })}
                    >
                      <TextRotationNoneIcon />
                    </button>
                  )}
                </SwitchSelectionMode>
              </div>
            </div>
          );
        }}
      </Toolbar>
    );
  };

  const defaultLayoutPluginInstance = defaultLayoutPlugin({
    renderToolbar,
    toolbarPlugin: {
      searchPlugin: {
        onHighlightKeyword: (props) => {
          props.highlightEle.style.outline = "2px solid #f44336";
          props.highlightEle.style.backgroundColor = "#f44336";
        },
      },
    },
  });

  // if (loading) {
  //   return (
  //     <div className="flex flex-1 flex-col items-center justify-center h-full p-32">
  //       <Typography className="text-20 mb-16" color="textSecondary">
  //         {t("loading")}
  //       </Typography>
  //       <LinearProgress className="w-xs" color="secondary" />
  //     </div>
  //   );
  // }

  // if (!data?.getPdfFile) {
  //   return <SecondaryText text={t("inputModuleApp:error.no_file_found")} />;
  // }

  // if (error) {
  //   return <SecondaryText text={t("inputModuleApp:error.loading_pdf")} />;
  // }tp://localhost:8885/public/uploads/punishments/1648722249-2-8691.pdf";

  return (
    <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.2.146/build/pdf.worker.min.js">
      <div
        style={{
          height: "720px",
          width: "100%",
        }}
      >
        <Viewer
          fileUrl={url}
          plugins={[defaultLayoutPluginInstance, selectionModePluginInstance]}
        />
      </div>
    </Worker>
  );
}

export default PDFDocument;
