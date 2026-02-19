import AnalyticsController from "../AnalyticsController.web";
import React from "react";
import DetailReportList from "./DetailReportList.web";

interface Props {
    navigation: () => void;
    id: string;
    handleClick: () => void;
}

export default class DetailReportListMain extends AnalyticsController {
    constructor(props: Props) {
        super(props);
    }
    render() {
        return (
            <DetailReportList
                summaryReportList={this.state.summaryReportList}
                openModal={this.state.openModal}
                handleCloseModal={this.handleCloseModal}
                handleOpenModal={this.handleOpenModal} 
                csvSucessShow={this.state.csvSucessShow}
                getExportReportApicall={this.getExportReportApicall}
            />
        );
    }
}