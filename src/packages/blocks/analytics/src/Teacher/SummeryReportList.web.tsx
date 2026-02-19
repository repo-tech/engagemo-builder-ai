import React, { useState } from "react";
import {
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Paper,
    Box,
    Modal
} from '@material-ui/core';
import { greenCheck, redCross } from "../assets";
import { calenderIconActive } from "../../../../components/src/assets";
import { makeStyles } from "@material-ui/core/styles";
import ExportModal from "../components/ExportModal.web";

type TextTransformProperty = "capitalize"
type TextAlignProperty = 'center'

const useStyles = makeStyles((theme) => ({

    dataTable: {
        padding: '0px',
        borderRadius: '8px',
        boxShadow: '0px 0px 3px 1px rgba(52,146,159,0.16)',
        margin: '0px 15px',
        overflow: "scroll", scrollbarColor: "#2B3D7D white", width: "100%"
    },
    tableHead: {
        backgroundColor: '#fdf4dc',
    },
    tHeading: {
        fontFamily: "Poppins",
        color: '#202020',
        fontSize: '16px',
        fontWeight: 500,
        textAlign: 'center' as TextAlignProperty
    },
    exportButton: {
        cursor: 'pointer', margin: '10px 0px', padding: '10px 30px',
        border: "none",
        borderRadius: '8px', color: '#fff', fontSize: '18px', fontWeight: 'bold', fontFamily: 'Poppins',
        [theme.breakpoints.down('xs')]: {
            width:"90%"
        },
    },
    tableDtail: {
        fontFamily: "Poppins",
        color: '#2c2c2e',
        fontSize: '14px',
        fontWeight: 400,
        textAlign: 'center' as TextAlignProperty,
        textTransform: "capitalize" as TextTransformProperty
    },
    imageCheck1: {
        display: 'flex', width: '100%', justifyContent: 'center'
    },
    dateStylesContainer: {
        display: "flex",
        background: "#F4F7FF",
        padding: "5px",
        borderRadius: "8px",
        justifyContent: "center",
        alignItems: "center"
    },
    createdOndateStyle: {
        color: "#757575",
        fontFamily: "Poppins",
        fontSize: '16px',
        margin: "0px 10px",
    },
    dateStyle: {
        color: "#2B3D7D",
        fontFamily: "Poppins",
        fontSize: '16px',
        fontWeight: "bold",
        background: "#CED8FC",
        padding: "5px",
        margin: "5px",
        borderRadius: "8px",
    },
    exportBtnLayout: {
        margin: '-10px 10px 20px 20px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        [theme.breakpoints.down('xs')]: {
            flexDirection:"column"
           },
    }
}));

const SummeryReportListing = (props: any) => {

    const summaryColums: { summaryLabel: string }[] = [
        { summaryLabel: "Student Name" },
        { summaryLabel: "Multiple Choice Questions" },
        { summaryLabel: "Open Ended Questions" },
        { summaryLabel: "Polling Questions" },
        { summaryLabel: "Word Cloud" },
        { summaryLabel: "Graphic Organizers" },
        { summaryLabel: "Matching Questions" },
    ];
    const { summaryReportList, handleCloseModal, openModal, handleOpenModal, csvSucessShow ,getExportReportApicall} = props
    const classes = useStyles();
    const formatDate = (date: any) => {
        const day = date.getDate();
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        return `${month}/${day}/${year}`;
    };
    const todayDate = formatDate(new Date());
    return (
        <div>
            <div className={classes.exportBtnLayout}>
                <Box className={classes.dateStylesContainer}>
                    <img src={calenderIconActive} />
                    <p className={classes.createdOndateStyle}>Created on</p>
                    <p className={classes.dateStyle}>{todayDate}</p>
                </Box>
                <button className={classes.exportButton} data-testid="exportButton"
                    onClick={handleOpenModal} type="submit" style={{ background: 'linear-gradient(133deg, #2B3D7D 31.28%, #39C6B3 181.36%), linear-gradient(180deg, #68008C 0%, #A63F8D 100%), #FE575A' }} >
                    Export
                </button>
            </div>
            <TableContainer className={classes.dataTable} component={Paper} style={summaryReportList?.length === 0 ? { maxHeight: "auto" } : { maxHeight: "55vh" }}>
                <Table >
                    <TableHead className={classes.tableHead}>
                        <TableRow>
                            {summaryColums.map((column, index) => (
                                <TableCell className={classes.tHeading} key={index} >
                                    {column.summaryLabel}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {summaryReportList?.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    style={{ textAlign: 'center' }}
                                    colSpan={summaryColums.length + 2}
                                >
                                    No records found
                                </TableCell>
                            </TableRow>
                        ) : (
                            summaryReportList?.map((row: any, index: number) => (
                                <TableRow key={index}>
                                    <TableCell className={classes?.tableDtail}>{row.student_name}</TableCell>
                                    <TableCell className={classes?.tableDtail}>{row.mcq_marks}/{row.total_mcq_marks}</TableCell>
                                    <TableCell >
                                        <Box className={classes?.imageCheck1}>
                                            {row.open_ended_question ? < img src={greenCheck} /> : < img src={redCross} />}</Box>
                                    </TableCell>
                                    <TableCell >
                                        <Box className={classes?.imageCheck1}>
                                            {row.polling_question_marks ? < img src={greenCheck} /> : < img src={redCross} />}</Box>
                                    </TableCell>
                                    <TableCell className={classes?.tableDtail}>{row.sum_word_cloud}</TableCell>
                                    <TableCell className={classes?.tableDtail}>{row.graphic_organisation_marks}</TableCell>
                                    <TableCell className={classes?.tableDtail}>{row.sum_matching_question_marks}/{row.total_matching_question_marks}</TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
            <Modal open={openModal} onClose={handleCloseModal}>
                <ExportModal
                    data-test-id="option-modal"
                    handleCloseModal={handleCloseModal}
                    csvSucessShow={csvSucessShow}
                    getExportReportApicall={getExportReportApicall}
                />
            </Modal>
        </div>
    );
};

export default SummeryReportListing;
