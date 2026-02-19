import React from "react";
import { Box, Modal } from '@material-ui/core';
import { makeStyles } from "@material-ui/core/styles";
import { calenderIconActive } from '../../../../components/src/assets';
import { download, greenCheck, redCross } from "../assets";
import DownloadModal from "../components/DownloadModal.web";

const useStyles = makeStyles(() => ({
    dateContainer1: {
        display: "flex",
        justifyContent: "center",
        padding: "5px",
        alignItems: "center",
        borderRadius: "8px",
        background: "#F4F7FF",
    },
    createdOnDate: {
        color: "#757575",
        fontSize: '16px',
        fontFamily: "Poppins",
        margin: "0px 10px",
    },
    date1: {
        color: "#2B3D7D",
        fontFamily: "Poppins",
        fontSize: '16px',
        fontWeight: "bold",
        background: "#CED8FC",
        padding: "5px",
        borderRadius: "8px",
        margin: "5px",
    },
    sTitle: {
        width: "100%",
        fontSize: "18px",
        color: "#1e252b",
        marginBottom: "5px",
        borderBottom: "2px solid #e3e5ea",
        paddingBottom: "10px",
    },
    sBlock: {
        padding: "10px 20px",
        height: "fit-content",
        background: "#f5f5f5",
        width: "15%",
        borderRadius: "12px",
    },
    sDetail: {
        borderRadius: "12px",
        border: "1px solid #cccccc",
        borderBottomLeftRadius: "12px",
        width: "100%",
        borderBottomRightRadius: "12px",
    },
    sDetailContainer: {
        width: "70%",
        overflow: "scroll", scrollbarColor: "#2B3D7D white",
        height: "100vh",
    },
    sName: {
        margin: "0",
        fontSize: "18px",
        background: "#2b3d7d",
        padding: "10px",
        borderTopLeftRadius: "12px",
        color: "#e3e7ea",
        borderTopRightRadius: "12px",
    },
    bContainer: {
        padding: "10px",
    },
    bTitle: {
        margin: "0",
        background: "#d5d8e5",
        fontSize: "18px",
        borderTopRightRadius: "12px",
        borderTopLeftRadius: "12px",
        padding: "10px",
    },
    bAnswer: {
        margin: "0",
        background: "#f5f5f5",
        fontSize: "18px",
        borderBottomLeftRadius: "12px",
        padding: "10px",
        borderBottomRightRadius: "12px",
    },
    QuetionContainer: {
        borderRadius: "8px",
        display: "flex",
        background: "white",
        fontSize: "16px",
        padding: "10px",
        gap: "10px"
    },
    Question: {
        margin: "0",
    },
    aContainer: {
        gap: "10px",
        display: "flex",
    },
    answer: {
        fontSize: "16px",
        padding: "10px",
    },
    aGreen: {
        fontSize: "16px",
        color: "#00cab5",
        padding: "10px",
    },
    aRed: {
        fontSize: "16px",
        color: "#fe575a",
        padding: "10px",
    },
    sDataName: {
        color: "#1e252b",
        padding: "8px 10px",
    },
    studentDataNameHover: {
        padding: "8px 10px",
        color: "#1e252b",
        "&:hover": {
            backgroundColor: "#2b3d7d",
            color: "white",
            borderRadius: "10px",
        },
    },
    graphicTitle: {
        fontSize: "18px",
        padding: "10px",
        color: "#2b3d7d"
    }
}));
const DetailReportList = (props: any) => {
    const { openModal, handleOpenModal, csvSucessShow, handleCloseModal, studentData } = props
    const classes = useStyles();

    const dateFormate = (date: any) => {
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();
        return `${month}/${day}/${year}`;
    };
    const todayDay = dateFormate(new Date());
    return (
        <div>
            <div style={{ margin: '-10px 10px 20px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box className={classes.dateContainer1}>
                    <img src={calenderIconActive} />
                    <p className={classes.createdOnDate}>Created on</p>
                    <p className={classes.date1}>{todayDay}</p>
                </Box>
                <img src={download} onClick={handleOpenModal} />
            </div>
            <div
                style={{
                    margin: "-10px 10px 20px 20px",
                    display: "flex",
                    justifyContent: "space-around",
                }}
            >
                <div className={classes.sBlock}>
                    <div className={classes.sTitle}>Students</div>
                    {studentData?.map((item: any, index: number) => (
                        <div className={classes.studentDataNameHover}>
                            <p className={classes.sDataName}>
                                {index >= 10 ? index + 1 : `0${index + 1}`} {item?.attributes?.full_name}
                            </p>
                        </div>
                    ))}
                </div>
                <div className={classes.sDetailContainer}>
                    <div className={classes.sDetail}>
                        <p className={classes.sName}>Student Name</p>
                        <div className={classes.bContainer}>
                            <p className={classes.bTitle}>Multiple Choice Questions</p>
                            <div className={classes.bAnswer}>
                                <div className={classes.QuetionContainer}>
                                    <p className={classes.Question}>Question 1: What is 2+2?</p>
                                    < img src={greenCheck} />
                                </div>
                                <p className={classes.answer}>Answer: 4</p>
                                <p className={classes.aGreen}>Student answer: 4</p>
                                <p className={classes.aRed}>Student answer: 4</p>
                            </div>
                        </div>
                        <div className={classes.bContainer}>
                            <p className={classes.bTitle}>Open Ended Question</p>
                            <div className={classes.bAnswer}>
                                <div className={classes.QuetionContainer}>
                                    <p className={classes.Question}>Question 1: What do you know about global warming?</p>
                                </div>
                                <p className={classes.answer}>
                                    Student answer: I know it is bad for farmers
                                </p>
                            </div>
                        </div>
                        <div className={classes.bContainer}>
                            <p className={classes.bTitle}>Word Cloud</p>
                            <div className={classes.bAnswer}>
                                <div className={classes.QuetionContainer}>
                                    <p className={classes.Question}>Question 1: Write 4 adjectives about school</p>
                                </div>
                                <p className={classes.answer}>Answer 1: Fun</p>
                                <p className={classes.answer}>Answer 2: Instructive</p>
                                <p className={classes.answer}>Answer 3: Exciting</p>
                            </div>
                        </div>
                        <div className={classes.bContainer}>
                            <p className={classes.bTitle}>
                                KWL Chart (or other types of graphic organizers)
                            </p>
                            <div className={classes.bAnswer}>
                                <div className={classes.QuetionContainer}>
                                    <p className={classes.Question}>
                                        Question 1: Write things you know about global warming,
                                        you want to know about global warming and you have learned
                                        about global warming
                                    </p>
                                </div>
                                <li className={classes.graphicTitle}>Answers grouped per title</li>
                                <p className={classes.answer}>Know: It is bad for farmers</p>
                                <p className={classes.answer}>What: Why does it happen?</p>
                                <p className={classes.answer}>Learn: NO ANSWER</p>
                            </div>
                        </div>
                        <div className={classes.bContainer}>
                            <p className={classes.bTitle}>Open Ended Question 2</p>
                            <div className={classes.bAnswer}>
                                <div className={classes.QuetionContainer}>
                                    <p className={classes.Question}>
                                        Question 1: How can you improve collaboration in terms?
                                    </p>
                                </div>
                                <p className={classes.answer}>
                                    Student answer: With clear communication
                                </p>
                            </div>
                        </div>
                        <div className={classes.bContainer}>
                            <p className={classes.bTitle}>Matching Questions</p>
                            <div className={classes.bAnswer}>
                                <div className={classes.QuetionContainer}>
                                    <p className={classes.Question}>Question 1: Match the investors with their inventions</p>
                                </div>
                                <div className={classes.aContainer}>
                                    <p className={classes.answer}>Pair 1: Edison - Light Bulb</p>
                                    < img src={greenCheck} />
                                </div>
                                <div className={classes.aContainer}>
                                    <p className={classes.answer}>Pair 2: Bell - Telephone</p>
                                    < img src={greenCheck} />
                                </div>
                                <div className={classes.aContainer}>
                                    <p className={classes.answer}>Pair 3: Gutenberg - Electricity</p>
                                    < img src={redCross} />
                                </div>
                            </div>
                        </div>
                        <div className={classes.bContainer}>
                            <p className={classes.bTitle}>Polling</p>
                            <div className={classes.bAnswer}>
                                <div className={classes.QuetionContainer}>
                                    <p className={classes.Question}>
                                        Question 1: Which one is more fun?
                                    </p>
                                </div>
                                <p className={classes.answer}>Why is it important to do sports?</p>
                                <p className={classes.answer}>Student Answer: 4</p>
                                <p className={classes.answer}>Student Answer: it makes us healthy</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <Modal onClose={handleCloseModal} open={openModal}>
                <DownloadModal
                    handleCloseModal={handleCloseModal}
                    data-test-id="option-modal"
                    csvSucessShow={csvSucessShow}
                />
            </Modal>
        </div>
    );
};

export default DetailReportList;