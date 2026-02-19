import React from "react";
import { Box, Typography, Grid,MenuItem,Button, NoSsr , Modal,Select,TextField, Tab,ListItemText} from "@material-ui/core";
import DashboardController from "../../DashboardController";
import Loader from "../../../../../components/src/Loader.web";
import Sidebar from "../../../../../components/src/Sidebar.web";
import AppHeaderWeb from "../../../../../components/src/AppHeader.web";
import SearchInput from "../../../../../components/src/SearchInput.web";
import ClearIcon from "@material-ui/icons/Clear";
const configJSON = require("../../config");
import CustomBreadcrumb from "../../../../../components/src/CustomBreadcrumb.web"
import CheckIcon from '@material-ui/icons/Check';
import CloseIcon from  '@material-ui/icons/HighlightOff';
import AccessTimeIcon from "@material-ui/icons/AccessTime";
import {
    MuiPickersUtilsProvider,
    KeyboardDatePicker,
    KeyboardTimePicker
  } from "@material-ui/pickers";
  import DateFnsUtils from "@date-io/date-fns";
  import moment from "moment";
import { FilterIcon, DefaultClassIcon, noClassImg,
     TickIcon,  SuccessIcon,  assignments,  quizzes, StudentIcon } from "../../assets"
import Checkbox from '@material-ui/core/Checkbox';
import CircularProgress from "@material-ui/core/CircularProgress";
import { Autocomplete } from '@material-ui/lab';
import CheckBoxOutlineBlankIcon from '@material-ui/icons/CheckBoxOutlineBlank';
import CheckBoxIcon from '@material-ui/icons/CheckBox';
import TaskPagesList from "../../../../tasks/src/TaskPagesList.web";
import { Roles } from "../../../../../components/src/types";
import { Assignments, Card, QuizzeList, StyleBox, StyledBox, StyledTab, StyledTabs } from "../../../../../components/src/AssignNewTaskComp/TeacherAssignNewTask";
import EditModal from "./EditModal.web";
import DeleteConfirmationModal from "./DeleteConfirmationModal.web";
import { searchIcon } from "../../../../../components/src/assets";
import { getStorageData, setStorageData } from "../../../../../framework/src/Utilities";

const styles = {
    tabs: {
        "&.MuiTabs-root": {
            boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.122705)",
            borderRadius: "8px",
            border: "0.2px solid #2B3D7D",
        },
        "& .MuiTabs-indicator": {
            display: "none",
        },
        "&.MuiTabs-flexContainer": {
            display: "flex",
            justifyContent: "center",
            marginTop: "20px",
        },
    },
    tab: {
        "&.MuiTab-root": {
            fontWeight: 500,
            color: "#2B3D7D",
            width: "218px",
            fontSize: "20px",
            textTransform: "capitalize",
            borderRadius: "8px",
        },
        "&.MuiTab-root.Mui-selected": {
            color: "#FFFFFF",
            fontWeight: 600,
            textTransform: "capitalize",
            backgroundImage:
                "linear-gradient(to right bottom, rgba(0,10,77,1) 0%, rgba(21,8,112,1) 36%, rgba(41,142,139,1) 100%)",
                borderRadius: "8px",
            fontSize: "20px",
            width: "218px",
        },
    },
    itemBox2: {
        alignItems: "center",
        justifyContent: "space-evenly",
        display: "flex",
        border: "1px solid rgba(149, 157, 165, 0.2)",
        padding: "15px 30px",
        borderRadius: "10px",
        boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
        minHeight: "204px",
        cursor: "pointer",
        flexDirection: "column" as "column",
        maxWidth: "180px",
        "&:hover": {
          background: "#ebf8fe",
          borderColor:"#3093DDFF",
          color: "#121212"
        }
      },
    searchBarLayout: {
        display: "flex",
        gap: "5%"
    },
    tabBar: {
        marginTop: "30px",
        display: "flex",
        justifyContent: "space-between"
    },
    addButtonLayout: {
        display: "flex",
        justifyContent: "space-between",
        marginTop: "20px",
        marginBottom: "20px",
    },
    head: {
        color: "#202020",
        backgroundColor: "#FDF4DC",
        fontWeight: 500,
        fontFamily: "Poppins",
        fontSize: "16px",
    },
    body: {
        color: "#3F526D",
        fontSize: "14px",
        fontWeight: 400,
        fontFamily: "Poppins",
    },
    input: {
      borderRadius: 4,
      border: '1px solid #ccc',
      padding: '10px 12px',
      '&:hover': {
        borderColor: '#888',
      },
      '&.Mui-focused': {
      },
    },
    inputRoot: {
      '&:before': {
        borderBottom: 'none',
      },
      '&:after': {
        borderBottom: 'none',
      },
    },
    imageBox: {
      width: "90px",
      height: "90px",
      border: "1px solid rgba(149, 157, 165, 0.2)",
      marginRight: "10px",
      padding: "8px",
      borderRadius: "10px",
      backgroundColor: "#fff",
    },
    listItemImage: {
      width: "100%",
      height: "100%",
    },
};

interface UserEmailClassData {
  id: string;
  attributes: {
    class_name: string;
  }
}
interface UserEmailStudentEmail {
  id: string;
  email: string;
}
  
class AssignNewTask extends DashboardController {

       options = [
        {
          name: "Assignments",
          image: assignments,
          action:"Assignment"
        },
        {
            name: "Quizzes",
            image: quizzes,
            action:"Quiz"
          },
      ];
       menuProps = {
        getContentAnchorEl: null,
        anchorOrigin: {
          vertical: 'bottom' as "bottom",
          horizontal: 'left' as "left",
        },
        transformOrigin: {
          vertical: 'top' as "top",
          horizontal: 'left' as "left",
        },
        PaperProps: {
          style: {
            maxHeight: 48 * 4.5 + 8,
            border:"1px solid gray",
            borderTop: "none",
            padding:"0px"
          },
 
        },
      };
    
    async componentDidMount() {
        this.setState({
          role: window.localStorage.getItem("role")
        });

        this.getQuizData("assignment");
        this.getClassesData();

        let mainTabs = await getStorageData('assignTaskMainTab');
        let bottomTabs = await getStorageData('assignTaskTab');

        if(mainTabs == 1){
          this.setState({ activeState: true })
        }else{
          this.setState({ activeState: false })
        }

        this.setState({ tabValue: Number(bottomTabs) })
    }

  handleTabs = (value:string , status: boolean) => {
    this.setState({activeState: status, loading: true, quizList: [], page: 1, taskListPageNo: 1})
    this.getQuizData(value);
    if(value === 'quiz'){
      setStorageData('assignTaskMainTab', '1')
    }else{
      setStorageData('assignTaskMainTab', '0')
    }
  }
  renderTabs = () => {
    const { emailActiveTab } = this.state;
    const { tabAfter, tabBefore } = webStyles;
    
    if (emailActiveTab === "CLASS") {
      return (
        <>
          <Tab style={{ ...tabAfter, width: "160px" }} label="Class" />
          <Tab style={{ ...tabBefore, width: "160px" }} label="User Email" data-testId="quizId3" onClick={() => this.handleEmailTabs("USEREMAIL")} />
          <Tab style={{ ...tabBefore, width: "160px" }} label="User Group" data-testId="quizId4" onClick={() => this.handleEmailTabs("USERGROUP")} />
        </>
      );
    } else if (emailActiveTab === "USEREMAIL") {
      return (
        <>
          <Tab style={{ ...tabBefore, width: "160px" }} label="Class" data-testId="LibraryId2" onClick={() => this.handleEmailTabs("CLASS")} />
          <Tab style={{ ...tabAfter, width: "160px" }} label="User Email" />
          <Tab style={{ ...tabBefore, width: "160px" }} label="User Group" data-testId="quizId5" onClick={() => this.handleEmailTabs("USERGROUP")} />
        </>
      );
    } else {
      return (
        <>
          <Tab style={{ ...tabBefore, width: "160px" }} label="Class" data-testId="LibraryId3" onClick={() => this.handleEmailTabs("CLASS")} />
          <Tab style={{ ...tabBefore, width: "160px" }} label="User Email" data-testId="LibraryId4" onClick={() => this.handleEmailTabs("USEREMAIL")} />
          <Tab style={{ ...tabAfter, width: "160px" }} label="User Group" />
        </>
      );
    }
  }
  renderQuizTab = () => {
    return (
      <React.Fragment>
        <Box style={{ border: "1px solid #2B3D7D", borderRadius:"4px" }}>
          {!this.state.activeState
            ? <React.Fragment>
                <Tab style={webStyles.tabAfter} label="Assignment" />
                <Tab style={webStyles.tabBefore} label="Quiz" data-testId="quizId" onClick={()=>this.handleTabs("quiz", true)}/>
              </React.Fragment>
            : <React.Fragment>
                <Tab style={ webStyles.tabBefore} label="Assignment" data-testId="assignmentId" onClick={()=> this.handleTabs("assignment",false) } />
                <Tab style={webStyles.tabAfter} label="Quiz" />
              </React.Fragment>
          }
        </Box>
      </React.Fragment>
    )
  }


  handleValidationMsg = (val: string, isValidCheck: boolean, message: string) => {
    if (val === '' && isValidCheck) {
      return message;
    } else {
      return ""
    }
  }
  handleStartDueDateValidateMsg = (val: boolean, isValidCheck: boolean, message: string) => {
    if (val && isValidCheck) {
      return message;
    } else {
      return ""
    }
  }
  handleStartDueTimeSameValidationMsg = (isCheck: boolean, message: string) => {
    if (isCheck) {
      return message;
    } else {
      return ""
    }
  }
  initStartDate = () => {
    return this.state.selectedStartDate
      ? moment(this.state.selectedStartDate, "DD/MM/YYYY", true).toDate()
      : undefined;
  };
  initDueDate = () => {
    return this.state.selectedDueDate
      ? moment(this.state.selectedDueDate, "DD/MM/YYYY", true).toDate()
      : undefined;
  };

  handleStartDateChange = (date: any) => {
    const formattedDate: string = moment(date).format("DD/MM/YYYY");
    this.setState({ selectedStartDate: formattedDate, isStartDueDateEvent: false });
  };

  handleDueDateChange = (date: any) => {
    const formattedDate: string = moment(date).format("DD/MM/YYYY");
    this.setState({ selectedDueDate: formattedDate, isStartDueDateEvent: false }, () => {
      if (this.isValidateAssignTask()) {
        this.setState({isValidateCreateEvent: this.isValidateAssignTask()});
      }
    });
  };


  handleStartTimeChange = (event: any) => {
    let formatted=  moment(event).format('hh:mm A');
      this.setState({selectedStartTime: formatted, isSameStartDueTime: false})
  }
  initStartTime = () => {
    return this.state.selectedStartTime
      ? moment(this.state.selectedStartTime,  'hh:mm A').toDate() 
      : undefined;
  };
  handleDueTimeChange = (event: any) => {
    let formatted=  moment(event).format('hh:mm A');
      this.setState({selectedDueTime: formatted,isSameStartDueTime: false})
  }
  initDueTime = () => {
    return this.state.selectedDueTime
      ? moment(this.state.selectedDueTime,  'hh:mm A').toDate() 
      : undefined;
  };
  renderAutoCompleteForClass = (id: string, options: any) => {
    return (
      <Autocomplete
        id={id}
        data-testId={id}
        placeholder="Class"
        value={{
          id: options.classId,
          attributes: { class_name: options.className }
        }}
        options={this.state.classesData}
        getOptionLabel={(option) => option?.attributes?.class_name}
        onChange={options.changeHandler}
        style={{fontFamily:"poppins", lineHeight:"14px", fontSize:"14px", marginTop:"10px"}}
        renderInput={(params) => (
          <TextField {...params} variant="outlined" label="Class" inputProps={{ ...params.inputProps }} />
        )}
        renderOption={(props: UserEmailClassData, option: any) => {
          return (
            <React.Fragment key={props.id}>
              <span>{props?.attributes?.class_name}</span>
              <CheckIcon fontSize="small" style={{ visibility: option.selected ? 'visible' : 'hidden' }} />
            </React.Fragment>
          );
        }}
      />
    )
  }
  
  renderSelectBox = () => {
    const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
    const checkedIcon = <CheckBoxIcon fontSize="small" style={{ fill: "#1976d2" }} />;
    return (
      <React.Fragment>
        <Box style={{display: "flex", gap: "5%",justifyContent: "space-around", padding: "30px", width: "95%"}}>
          <Box style={{width:"50%"}}>
            {this.renderAutoCompleteForClass("user-email-class-name", {
              classId: this.state.assignNewSelectedUserEmailClassId,
              className: this.state.assignNewSelectedUserEmailClassName,
              changeHandler: this.handleUserEmailClassNameChange,
            })}
          </Box>
          <Box style={{width:"50%"}}>
            <Autocomplete
              id="user-email-student-email"
              data-testId="user-email-student-email"
              multiple
              placeholder="Student Email"
              noOptionsText="No Records Found"
              value={this.state.assignNewSelectedUserEmailStudentEmails}
              options={this.state.studentMails}
              getOptionLabel={(option) => option?.email}
              onChange={this.handleUserEmailStudentEmailChange}
              style={{fontFamily:"poppins", lineHeight:"14px", fontSize:"14px", marginTop:"10px"}}
              renderInput={(params) => (
                <TextField {...params} variant="outlined" label="Student Email" inputProps={{ ...params.inputProps }} />
              )}
              renderOption={(props: UserEmailStudentEmail, option: any) => {
                const { id, ...optionProps } = props;
                return (
                  <li key={id} {...optionProps}>
                    <Checkbox
                      icon={icon}
                      checkedIcon={checkedIcon}
                      style={{ marginRight: 8 }}
                      checked={option.selected}
                    />
                    {props?.email}
                </li>
                );
              }}
            />
          </Box>
        </Box>
      </React.Fragment>
    );
  }

  renderCalender = () => {
    const timeOptions: any[] = [];
    const startTime = new Date();
    startTime.setHours(0, 0, 0, 0); // Set to midnight
    for (let i = 0; i < 24 * 4; i++) {
      // 24 hours * 4 intervals/hour
      const time = new Date(startTime.getTime() + i * 15 * 60 * 1000); // Add 15 minutes
      timeOptions.push(time);
    }
    return <Box display={'flex'}>
          <Box display="flex" alignItems={"baseline"}>
          <MuiPickersUtilsProvider utils={DateFnsUtils}>
              <Box mb={"1rem"}>
                <Typography style={webStyles.saveTimeTypo}>Start Date & Time</Typography>
                <KeyboardDatePicker
                  id="startDate"
                  name="startDate"
                  variant="dialog"
                  data-testid={"startDateId"}
                  format="dd/MM/yyyy"
                  inputVariant="outlined"
                  onChange={this.handleStartDateChange}
                  style={{ ...webStyles.picker, ...webStyles.borderStartTimeRadius }}
                  value={this.initStartDate()}
                  labelFunc={() =>
                    this.state.selectedStartDate || "Select Date"
                  }
                  className="start-time"
                  InputProps={{
                    style: webStyles.inputDateStyle,
                  }}
                  minDate={new Date()}
                />
                <Typography style={webStyles.errorTypo}>{this.handleValidationMsg(this.state.selectedStartDate, this.state.isValidateCreateEvent, "Select Start Date")}</Typography>
                <Typography style={{ ...webStyles.errorTypo }}>{this.handleStartDueDateValidateMsg(this.state.isStartDueDateEvent, this.state.isValidateCreateEvent, "Start date is greater")}</Typography>
              </Box>
              <Box>
                <KeyboardTimePicker
                  margin="normal"
                  InputProps={{
                    style: webStyles.inputDateStyle,
                  }}
                  data-testid="startTimeId"
                  id="startTime"
                  inputVariant="outlined"
                  value={this.initStartTime()}
                  onChange={this.handleStartTimeChange}
                  labelFunc={() =>
                    this.state.selectedStartTime || 'Select Time'
                  }
                  minutesStep={15}
                  mask="__:__ _M"
                  ampm
                  views={['hours', 'minutes']}
                  inputProps={{ step: 900 }}
                  className="due-time"
                  keyboardIcon={<AccessTimeIcon />}
                  style={{ ...webStyles.picker, ...webStyles.borderDueTimeRadius }}

                  {...timeOptions}
                />
                <Typography style={webStyles.errorTypo}>{this.handleValidationMsg(this.state.selectedStartTime, this.state.isValidateCreateEvent, "Select Start Time")}</Typography>
                <Typography style={webStyles.errorTypo}>{this.handleStartDueTimeSameValidationMsg(this.state.isSameStartDueTime, "Time are same!")}</Typography>
              </Box>
            </MuiPickersUtilsProvider>
          </Box>
          <Box display="flex" alignItems={"baseline"} ml={'1rem'}>
            <MuiPickersUtilsProvider utils={DateFnsUtils}>
              <Box>
                <Typography style={webStyles.saveTimeTypo}>Due Date & Time</Typography>
                <KeyboardDatePicker
                  id="dueDate"
                  name="startDate"
                  variant="dialog"
                  data-testid={"dueDateId"}
                  inputVariant="outlined"
                  onChange={this.handleDueDateChange}
                  inputProps={{ style: { fontFamily: 'Poppins', } }}
                  value={this.initDueDate()}
                  labelFunc={() =>
                    this.state.selectedDueDate || "Select Date"
                  }
                  format="dd/MM/yyyy"
                  className="start-time"
                  style={{ ...webStyles.picker, ...webStyles.borderStartTimeRadius }}
                  InputProps={{
                    style: webStyles.inputDateStyle,
                  }}
                  disabled={!this.state?.selectedStartDate || !this.state.selectedStartTime}
                  minDate={moment(this.state?.selectedStartDate, "DD/MM/YYYY", true)}
                />
                <Typography style={webStyles.errorTypo}>{this.handleValidationMsg(this.state.selectedDueDate, this.state.isValidateCreateEvent, "Select Due Date")}</Typography>
              </Box>
              <Box>
                <KeyboardTimePicker
                  margin="normal"
                  InputProps={{
                    style: webStyles.inputDateStyle,
                  }}
                  id="dueTime"
                  inputVariant="outlined"
                  value={this.initDueTime()}
                  onChange={this.handleDueTimeChange}
                  labelFunc={() =>
                    this.state.selectedDueTime || 'Select Time'
                  }
                  minutesStep={15}
                  ampm
                  views={['hours', 'minutes']}
                  inputProps={{ step: 900 }}
                  data-testid="dueTimeId"
                  keyboardIcon={<AccessTimeIcon />}
                  className="due-time"
                  style={{ ...webStyles.picker, ...webStyles.borderDueTimeRadius }}
                  mask="__:__ _M"
                  {...timeOptions}
                  disabled={!this.state?.selectedStartDate || !this.state.selectedStartTime}
                />
                <Typography style={webStyles.errorTypo}>{this.handleValidationMsg(this.state.selectedDueTime, this.state.isValidateCreateEvent, "Select Due Time")}</Typography>
                <Typography style={webStyles.errorTypo}>{this.handleStartDueTimeSameValidationMsg(this.state.isSameStartDueTime, "Time are same!")}</Typography>
              </Box>
            </MuiPickersUtilsProvider>
          </Box>
    </Box>
  }
  renderAutoCompleteTags = (tagValue: any) => {
    return <>
    { tagValue.map((option:any, index:number) => (
                  <Box
                  data-testId = "closeBoxId"
                    key={index}
                    style={{
                      height: '45px',
                      width: 'fit-content',
                      cursor: 'pointer',
                      padding: '5px',
                      borderRadius: '8px',
                      gap: '10px',
                      border: '1px solid rgba(149, 157, 165, 0.2)',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}
                  >
                    <CloseIcon
                    data-testId = "closeIconId"
                      style={{ color: '#2B3D7D' }}
                      onClick={this.deleteChips.bind(this,index)}
                    />
                    <Typography style={{ color: '#2B3D7D' }}>
                      {`Group - ${option?.attributes?.user_group_name}`}
                    </Typography>
                  </Box>
                ))
              }</>
  }

  renderGroupTabContent = () =>  {
    return (
      <Box style={{display: "flex", gap: "5%",justifyContent: "space-around", padding: "30px", width: "95%"}}>
        <Box style={{width:"50%"}}>
          {this.renderAutoCompleteForClass("user-group-class-name", {
            classId: this.state.assignNewSelectedUserGroupClassId,
            className: this.state.assignNewSelectedUserGroupClassName,
            changeHandler: this.handleUserGroupClassNameChange,
          })}
        </Box>
        <Box style={{width:"50%"}}>
          <Autocomplete
            multiple
            id="user-group-group-name"
            data-testId="user-group-group-name"
            noOptionsText="No Records Found"
            value={this.state.selectedChipsValue}
            onChange={this.handleChange}
            inputValue={this.state.searchnputValue}
            onInputChange={this.handleInputChange}
            placeholder="Search & Select Group"
            options={this.state.filteredUserGroupData}
            style={{fontFamily:"poppins", lineHeight:"14px", fontSize:"14px", marginTop:"10px"}}
            getOptionLabel={(option)=> this.getOption(option)}
            renderTags={(tagValue) => this.renderAutoCompleteTags(tagValue)}
            renderInput={(params) => (
              <TextField
                {...params}
                variant="outlined"
                InputProps={{
                  ...params.InputProps,
                }}
              />
            )}
            renderOption={(option, { selected }) => (
              <React.Fragment>
                <span>{option?.attributes?.user_group_name}</span>
                <CheckIcon fontSize="small" style={{ visibility: selected ? 'visible' : 'hidden' }} />
              </React.Fragment>
            )}
          />
        </Box>
      </Box>
    )
  }

  renderAssignTaskModal = () => {
    const isDisabled = this.isAssignNowDisabled();

    return (
      <Modal
        style={{display:"flex", justifyContent:"center", alignItems:"center"}}
        open={this.state.assignNewTasksModal}
        onClose={this.handleAssignNewTaskModal}
      >
        <Box  style={{...webStyles.paperOption ,width:"1208px",padding: "35px 0 24px 0", overflow:"hidden"}}>
          <Box style={{height:"90vh", width:"1208px" ,backgroundColor:"#FFFFFF"}}>
            <ClearIcon
              onClick={this.handleAssignNewTaskModal}
              style={webStyles.crossIconOption}
            />
            <Typography style={{fontFamily:"poppins", color:"#2B3D7D",fontSize:28, marginBottom:"10px",marginLeft:"30px", fontWeight:600}}>Assign Task</Typography>
            <Box>
              <Box style={webStyles.borderedBox}>{this.renderCalender()}</Box>
              <Box>
                <Typography style={{fontFamily:"poppins",marginLeft:"30px",marginBottom:"10px",marginTop:"10px", lineHeight:"14px", fontSize:`${this.state.emailActiveTab === "USEREMAIL" ? "16px" : "14px"}`, color:"#2C2C2E"}}>Assign to</Typography>
                <Box style={{ border: "1px solid #2B3D7D", borderRadius:"4px",width:" 480px", marginLeft: "30px" }}>
                  {this.renderTabs()}
                </Box>
                {
                  this.state.emailActiveTab== "CLASS" &&
                  <Box style={{width:"456px", padding:"20px 0 0 30px", marginBottom: "20px"}}>
                    <SearchInput
                      placeholder={"Search by name"}
                      handleSearchInput={this.handleSearch}
                      searchInput={this.state.inputValue}
                    />
                  </Box>
                }
                {(this.state.emailActiveTab == "CLASS") &&
                  <Box style={{height:"43vh", overflow:"auto", display: "flex", flexWrap: "wrap",gap: "20px",padding: "20px 15px 0 15px"}}>
                    {(this.state.loading) && (
                      <Box style={{ display: "flex", flex: 1, justifyContent: "center", alignItems: "center" }}>
                        <CircularProgress style={{color: "#2B3D7D"}} />
                      </Box>
                    )}
                    {(!this.state.loading && !this.state.classesData.length) && (
                      <Box>
                        <Typography style={{fontFamily:"poppins", fontSize:"18px"}}>No Records Found</Typography>
                      </Box>
                    )}
                    {this.state.classesData.map((item2:any) =>
                      <Card
                        key={item2.id}
                        style={{
                          border:`${this.state.selectedAssignment == item2.id ? "1px solid #2B3D7D":"1px solid rgba(149, 157, 165, 0.2)"}`,
                          background:`${this.state.selectedAssignment == item2.id ? "#E4F7F1":""}`,
                          width: '335px',
                          justifyContent: 'start',
                          padding: '0 15px'
                        }}
                        data-testId = "getFoldersDataId2"
                        onClick={()=> 
                          this.setState({
                            selectedAssignment: item2.id,
                            selectedClassName: item2?.attributes?.class_name,
                          })
                        }
                      >
                        {this.state.selectedAssignment == item2.id && <img src={TickIcon} style={{position: "absolute",left: "335px", top: "-17px"}} />}
                        <Box style={styles.imageBox}>
                          <img style={styles.listItemImage} src={item2.attributes.attachment || noClassImg} />
                        </Box>
                        <Box>
                          <Typography style={{fontFamily:"poppins", lineHeight:"32px", fontSize:"20px",letterSpacing:"0.2px",marginBottom: "10px"}}>
                            {item2.attributes.class_name}
                          </Typography>
                          <Box style= {{display:"flex", gap:"10px",justifyContent: "start",alignItems: "center"}}>
                            <img src={StudentIcon} style={{ height:"14px",width:"14px" }}/>
                            <Typography style={{ color:"#2B3D7D", fontSize:"14px",fontFamily:"poppins" }}>
                              {`Student Count - ${item2.attributes.student_count}`}
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    )}
                  </Box>
                }
                {(this.state.emailActiveTab == "USEREMAIL") && <React.Fragment>{this.renderSelectBox()}</React.Fragment>}
                {(this.state.emailActiveTab == "USERGROUP") && <React.Fragment>{this.renderGroupTabContent()}</React.Fragment>}
                {(this.state.emailActiveTab != "CLASS" ) && <Box style={{height:"400px", paddingTop:"25px", overflow:"auto", width:"1188px",display: "flex", flexWrap: "wrap",gap: "20px",paddingRight: "15px", position:"relative", top:"55px"}}></Box>}
                <Box style={{display:"flex",justifyContent:"flex-end", gap:"10px", alignItems:"center", paddingTop:"15px", paddingRight:"52px",position:"absolute",width:"100%",bottom:"11px",right:0,background:"#fff" }}>
                  <Button
                    style={{width:"150",height:"52", border:"0.5px solid #3F526D" ,borderRadius:"8px", color:"#3F526D", fontFamily:"poppins", lineHeight:"16px", fontSize:"18px",letterSpacing:"0.11px", textAlign:"center", textTransform: "capitalize"}}
                    data-testId="cancelId2"
                    onClick={() => {
                      if (this.state.classActiveTab) {
                        this.handleCancel("FOLDER");
                        this.getSharedLibraryData("");
                      } else {
                        this.handleCancel("ASSIGNMENTS");
                        this.getFoldersData();
                      }
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    style={{width:"150",height:"52",borderRadius:"8px", textAlign:"center", color:"white", fontFamily:"poppins", lineHeight:"16px", fontSize:"18px",letterSpacing:"0.11px", textTransform: "capitalize", backgroundImage:"linear-gradient(to right bottom, rgba(0,10,77,1) 0%, rgba(21,8,112,1) 36%, rgba(41,142,139,1) 100%)", opacity: (isDisabled ? 0.5 : 1)}}
                    data-testId="assignNowID"
                    disabled = {isDisabled}
                    onClick={() => this.assingTaskApi()}
                  >
                    Assign Now
                  </Button>
                </Box>
                <Box style={webStyles.tabBarStyle}></Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Modal>
    )
  }

  renderLibraryTabs = () => {
    return (
      <React.Fragment>
        <Box
          style={{
            border: "1px solid #2B3D7D",
            borderRadius:"4px",
            width:" 36.1%",
            marginLeft: "30px",
            display:"flex"
          }}
        >
          {!this.state.classActiveTab
            ? (
              <React.Fragment>
                <Tab style={webStyles.tabAfter} label="My Library" />
                <Tab style={webStyles.tabBefore} label="Shared Library" data-testId="quizId2" disabled={this.state.selectedClass!=="CLASS"} onClick={()=>this.handleClassTabs(true)}/>
              </React.Fragment>
            )
            : (
              <React.Fragment>
                <Tab style={ webStyles.tabBefore} label="My Library" data-testId="LibraryId" disabled={this.state.selectedClass!=="CLASS"} onClick={()=> this.handleClassTabs(false) } />
                <Tab style={webStyles.tabAfter} label="Shared Library" />
              </React.Fragment>
            )
          }
        </Box>
      </React.Fragment>
    )
  }
  renderAssignModal = () => {
    return <>
              <Modal style={{display:"flex", justifyContent:"center", alignItems:"center"}} open={this.state.openAssignModal} onClose={this.handleCloseModal}>
    <Box  style={webStyles.paperOption}>
    <Box style={webStyles.container}>
      <ClearIcon
        onClick={this.handleCloseModal}
        style={webStyles.crossIconOption}
      />
      <Box style={webStyles.popupContentOption}>
        <Typography style={webStyles.titleOption}>
          {configJSON.selectAssignOption}
        </Typography>
        <Box style={webStyles.optionsLayout}>
          {this.options.map((option: any) => (
            <Box key={option.name}>
              <StyleBox
                data-testId=" openModalId234"
                onClick={()=> this.handleOpenClassModal(option.action)}
              >
                <img src={option.image} style={webStyles.imageOption}  />
                <Typography style={webStyles.optionTitle}>
                  {option.name}
                </Typography>
              </StyleBox>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  </Box>
    </Modal>
    </>
  }
  renderFolderBox = () => {
    let folders: any = [];
    let foldersList: any = [];

    if (this.state.actionName === "Assignment") {
      folders = this.state.foldersList?.assignment_folders?.data || [];
      foldersList = this.state.foldersList?.assignments?.data || [];
    } else if (this.state.actionName === "Quiz") {
      folders = this.state.foldersList?.quiz_folders?.data || [];
      foldersList = this.state.foldersList?.quizzes?.data || [];
    }

    return (
      <React.Fragment>
        <Box style={{height:"425px", overflow:"auto", display: "flex", flexWrap: "wrap",gap: "20px",padding: "20px 30px 0 30px"}}>
          {folders.map((item2:any) => {
            let length = 0;
            if (this.state.actionName === "Assignment") {
              length = item2.attributes.assignments.data.length;
            } else if (this.state.actionName === "Quiz") {
              length = item2.attributes.quizzes.data.length;
            }
            return (
              <Card
                data-testId= "folderID"
                onClick={() => this.setState({
                  selectedFoldersData: item2,
                  selectedClassId: "",
                  assignentId: ""
                })}
                style={{
                  background: `${this.state.selectedFoldersData.id == item2.id ? "#ebf8fe":""}`,
                  borderColor:`${this.state.selectedFoldersData.id == item2.id ? "#3093DDFF" :  ""}`,
                  color: `${this.state.selectedFoldersData.id == item2.id ? "#121212" : ""}`,
                  width: '335px',
                  justifyContent: 'start',
                  padding: '0 15px'
                }}
              >
                <Box style={styles.imageBox}>
                  <img style={styles.listItemImage} src={noClassImg} />
                </Box>
                <Box>
                  <Typography style={{fontFamily:"poppins", lineHeight:"32px", fontSize:"20px",letterSpacing:"0.2px",marginBottom: "10px"}}>{item2.attributes.folder_name}</Typography>
                  <Box style={{display:"flex", gap:"10px",justifyContent: "start",alignItems: "center"}}>
                    <img src={StudentIcon} style={{height:"14px",width:"14px"}}/>
                    <Typography style={{color:"#2B3D7D", fontSize:"14px",fontFamily:"poppins"}}>{`Assingments - ${length}`}</Typography>
                  </Box>
                </Box>
              </Card>
            );
          })}
          {foldersList.map((item2:any, index: number) => {
            let taskName = "";
            let attachmentImg = "";
            if (this.state.actionName === "Assignment") {
              taskName = item2.attributes?.assignment_name;
              attachmentImg = item2.attributes?.assignment_attachment;
            } else if (this.state.actionName === "Quiz") {
              taskName = item2.attributes?.quiz_name;
              attachmentImg = item2.attributes?.quiz_attachment;
            }
            return (
              <Card
                style={{
                  border:`${this.state.selectedClassId == item2.id ? "1px solid #2B3D7D":"1px solid rgba(149, 157, 165, 0.2)"}`,
                  background:`${this.state.selectedClassId == item2.id ? "#E4F7F1":""}`,
                  width: '335px',
                  justifyContent: 'start',
                  padding: '0 15px'
                }}
                data-testId="selectedAssignmentId2"
                onClick={()=> this.handleFolders(item2)}
              >
                {this.state.selectedClassId == item2.id && <img src={TickIcon} style={{left: "335px", position: "absolute",top: "-17px"}} />}
                <Box style={styles.imageBox}>
                  <img style={styles.listItemImage} src={attachmentImg || noClassImg} />
                </Box>
                <Box>
                  <Box style={{display:"flex", gap:"10px", alignItems: "center" ,justifyContent: "start"}}>
                    <img src={StudentIcon} style={{height:"14px",width:"14px",}}/>
                    <Typography style={{fontFamily:"poppins",color:"#2B3D7D", fontSize:"14px",}}>{`Assingments ${index+1}`}</Typography>
                  </Box>
                  <Typography style={{fontFamily:"poppins", fontSize:"20px", lineHeight:"32px",letterSpacing:"0.2px",marginBottom: "10px"}}>{taskName}</Typography>
                </Box>
              </Card>
            );
          })}
          {(this.state.loading) && (
            <Box style={{ display: "flex", flex: 1, justifyContent: "center", alignItems: "center" }}>
              <CircularProgress style={{color: "#2B3D7D"}} />
            </Box>
          )}
          {(!this.state.loading && !folders.length && !foldersList.length) && (
            <Box>
              <Typography style={{fontFamily:"poppins", fontSize:"18px",}}>No Records Found</Typography>
            </Box>
          )}
        </Box>
        <Box style={{display:"flex",justifyContent:"flex-end", gap:"10px", alignItems:"center", padding:"52px" }}>
          <Button
            style={{width:"150",height:"52", border:"0.5px solid #3F526D" ,borderRadius:"8px", color:"#3F526D", fontFamily:"poppins", lineHeight:"16px", fontSize:"18px",letterSpacing:"0.11px", textAlign:"center",textTransform: "capitalize"}}
            data-testId="cancelId"
            onClick={() => {
              this.handleCancel("FOLDER");
              if (this.state.classActiveTab) {
                // API call for Shared Library
                this.getQuizData("assignment");
              } else {
                // API call for My Library
                this.getClassesData("");
              }
            }}
          >
            {this.state.selectedClass=="CLASS" ? "Cancel": "Previous" }
          </Button>
          <Button
            style={{width:"150",height:"52",borderRadius:"8px", textAlign:"center", color:"white",fontFamily:"poppins", lineHeight:"16px", fontSize:"18px",letterSpacing:"0.11px", textTransform: "capitalize", backgroundImage:"linear-gradient(to right bottom, rgba(0,10,77,1) 0%, rgba(21,8,112,1) 36%, rgba(41,142,139,1) 100%)"}}
            data-testId = "nextClickId2"
            disabled = {(
              this.state.selectedFoldersData.id ||
              this.state.selectedClassId ||
              this.state.assignentId
            ) ? false : true}
            onClick={()=> {
              this.setState({ inputValue: "" }, () => {
                this.handleCondition();
                this.getClassesData("");
              });
            }}
          >
            Next
          </Button>
        </Box>
      </React.Fragment>
    );
  }
  renderAssignmentBox = () => {
    return (
      <React.Fragment>
        <Box style={{height:"425px", overflow:"auto", display: "flex", flexWrap: "wrap",gap: "20px",padding: "20px 30px 0 30px"}}>
          {this.state.selectedAssignmentList.map((item2:any, index: number) =>
              <Card
                style={{
                  border:`${this.state.selectedClassId == item2.id ? "1px solid #2B3D7D":"1px solid rgba(149, 157, 165, 0.2)"}`,
                  background:`${this.state.selectedClassId == item2.id ? "#E4F7F1":""}`,
                  width: '335px',
                  justifyContent: 'start',
                  padding: '0 15px'
                }}
                data-testId="selectedAssignmentId"
                onClick={()=> this.handleFolders(item2, true)}
              >
                {this.state.selectedClassId == item2.id && <img src={TickIcon} style={{position: "absolute",left: "335px", top: "-17px"}} />}
                <Box style={styles.imageBox}>
                  <img style={styles.listItemImage} src={item2.attributes.assignment_attachment || noClassImg} />
                </Box>
                <Box>
                  <Box style={{display:"flex", gap:"10px",justifyContent: "center",alignItems: "center"}}>
                    <img src={StudentIcon} style={{height:"14px",width:"14px"}}/>
                    <Typography style={{color:"#2B3D7D", fontSize:"14px",fontFamily:"poppins"}}>{`Assingments ${index+1}`}</Typography>
                  </Box>
                  <Typography style={{fontFamily:"poppins", lineHeight:"32px", fontSize:"20px",letterSpacing:"0.2px",marginBottom: "10px"}}>{item2.attributes?.assignment_name}</Typography>
                </Box>
              </Card>
            )
          }
          {(!this.state.selectedAssignmentList.length) && (
            <Box>
              <Typography style={{fontFamily:"poppins", fontSize:"18px",}}>No Records Found</Typography>
            </Box>
          )}
        </Box>
        {(this.state.selectedClass != "FOLDER") && 
          <Box style={{display:"flex",justifyContent:"flex-end", gap:"10px", alignItems:"center", padding:"52px", marginTop:"80px" }}>
            <Button
              style={{width:"150",height:"52", border:"0.5px solid #3F526D" ,borderRadius:"8px",color:"#3F526D", fontFamily:"poppins", lineHeight:"16px", fontSize:"18px",letterSpacing:"0.11px", textAlign:"center",textTransform: "capitalize"}}
              data-testId="cancelId"
              onClick={() => this.handleCancel(this.state.selectedClass)}
            >
              {this.state.selectedClass=="CLASS" ? "Cancel": "Previous"}
            </Button>
            <Button
              style={{width:"150",height:"52",borderRadius:"8px", textAlign:"center", color:"white",fontFamily:"poppins", lineHeight:"16px", fontSize:"18px",letterSpacing:"0.11px",textTransform: "capitalize",backgroundImage:"linear-gradient(to right bottom, rgba(0,10,77,1) 0%, rgba(21,8,112,1) 36%, rgba(41,142,139,1) 100%)"}}
              data-testId = "nextClickId3"
              disabled = {this.state.assignentId ?  false : true}
              onClick={()=> this.handleClasses()}
            >
              Next
            </Button>
          </Box>
        }
      </React.Fragment>
    );
  }
  renderClassListModal = () => {
    return (
      <React.Fragment>
        <Modal
          style={{display:"flex", justifyContent:"center", alignItems:"center"}}
          open={this.state.openClassListModal}
          onClose={this.handleClassListModal}
        >
          <Box  style={{...webStyles.paperOption ,width:"1208px",overflow:"auto"}}>
            <Box style={{height:"90vh", width:"1208px", backgroundColor:"#FFFFFF"}}>
              <ClearIcon
                onClick={this.handleClassListModal}
                style={webStyles.crossIconOption}
              />
              <Typography style={{fontFamily:"poppins", color:"#2B3D7D",fontSize:28, marginBottom:"10px",marginLeft:"30px", fontWeight:600}}>Assign Task</Typography>
              {this.renderLibraryTabs()}
              <Box style={styles.addButtonLayout} sx={{ px: "35px" }}>
                <Box>
                  <Box style={{marginBottom:"10px"}}>
                    <CustomBreadcrumb
                      locations={this.locations}
                      destination={this.state.currentLocation}
                      redirect={this.redirect.bind(this)}
                    />
                  </Box>
                  <Box style={{width:"456px"}}>
                    <SearchInput
                      placeholder={"Search by name"}
                      data-testId = "searchClassId"
                      handleSearchInput={this.handleSearch}
                      searchInput={this.state.inputValue}
                    />
                  </Box>
                </Box>
              </Box>
              {(this.state.selectedClass == "CLASS") &&
                <Box style={{height:"425px", overflow:"auto", display: "flex", flexWrap: "wrap",gap: "20px",padding: "20px 18px 0 18px"}}>
                  {(this.state.loading) && (
                    <Box style={{ display: "flex", flex: 1, justifyContent: "center", alignItems: "center" }}>
                      <CircularProgress style={{color: "#2B3D7D"}} />
                    </Box>
                  )}
                  
                  {this.state.classesData.map((item2:any) => {
                    let className = 0;
                    let studentCount = 0;
                    if (this.state.classActiveTab) {
                      className = (this.state.actionName === "Assignment")
                        ? item2.attributes.assignment_name
                        : item2.attributes.quiz_name;
                      studentCount = item2.attributes.student_submit_count;
                    } else {
                      className = item2.attributes.class_name;
                      studentCount = item2.attributes.student_count;
                    }
                    return (
                      <Card
                        data-testId = "getFoldersDataId"
                        onClick={()=>{ this.setState({selectedClassData: item2}) }}
                        style={{
                          background: `${this.state.selectedClassData.id == item2.id ? "#ebf8fe":""}`,
                          borderColor:`${this.state.selectedClassData.id == item2.id ? "#3093DDFF" :  ""}`,
                          color: `${this.state.selectedClassData.id == item2.id ? "#121212" : ""}`,
                          width: '335px',
                          justifyContent: 'start',
                          padding: '0 15px'
                        }}
                      >
                        <Box style={styles.imageBox}>
                          <img style={styles.listItemImage} src={item2.attributes.attachment || noClassImg} />
                        </Box>
                        <Box>
                          <Typography style={{fontFamily:"poppins", lineHeight:"32px", fontSize:"20px",letterSpacing:"0.2px",marginBottom: "10px"}}>{className}</Typography>
                          <Box style={{display:"flex", gap:"10px",justifyContent: "start",alignItems: "center"}}>
                            <img src={StudentIcon} style={{height:"14px",width:"14px"}}/>
                            <Typography style={{color:"#2B3D7D", fontSize:"14px",fontFamily:"poppins"}}>{`Student Count - ${studentCount}`}</Typography>
                          </Box>
                        </Box>
                      </Card>
                    );
                  })}

                  {(!this.state.loading && !this.state.classesData.length) && (
                    <Box>
                      <Typography style={{fontFamily:"poppins", fontSize:"18px"}}>No Records Found</Typography>
                    </Box>
                  )}
                </Box>
              }
              {
                (this.state.selectedClass == "FOLDER") && <>{this.renderFolderBox()}</>
              }
              {
                (this.state.selectedClass == "ASSIGNMENTS") && <>{this.renderAssignmentBox()}</>
              }
              {(this.state.selectedClass == "CLASS") &&
                <Box style={{display:"flex",justifyContent:"flex-end", gap:"10px", alignItems:"center", padding:"52px",paddingBottom: 0}}>
                  <Button
                    style={{width:"150",height:"52", border:"0.5px solid #3F526D" ,borderRadius:"8px", color:"#3F526D",
                            fontFamily:"poppins", lineHeight:"16px", fontSize:"18px",letterSpacing:"0.11px", textAlign:"center",
                            textTransform: "capitalize"}}
                    data-testId="cancelId3"
                    onClick={() => { this.handleCancel(this.state.selectedClass); }}
                  >
                    {this.state.selectedClass=="CLASS" ? "Cancel": "Previous" }
                  </Button>
                  <Button
                    style={{width:"150",height:"52",borderRadius:"8px", textAlign:"center", color:"white",
                          fontFamily:"poppins", lineHeight:"16px", fontSize:"18px",letterSpacing:"0.11px", textTransform: "capitalize",
                          backgroundImage:"linear-gradient(to right bottom, rgba(0,10,77,1) 0%, rgba(21,8,112,1) 36%, rgba(41,142,139,1) 100%)"
                    }}
                    data-testId = "nextClickId"
                    disabled={this.state.selectedClassData.id ? false : true}
                    onClick={()=> {
                      this.setState({
                        inputValue: "",
                        selectedClass: "FOLDER",
                        foldersList: [],
                        selectedClassId: "",
                        selectedFoldersData: {},
                        assignNewSelectedClassId: this.state.selectedClassData?.id,
                        assignNewselectedTeacherId: this.state.selectedClassData?.attributes?.teacher_id,
                        assignNewSelectedClassName: this.state.selectedClassData?.attributes?.class_name
                      }, () => {
                        if (this.state.classActiveTab) {
                          // Shared Library
                          this.handleFolders(this.state.selectedClassData);
                          this.handleClasses();
                          this.getClassesData("");
                        } else {
                          // My Library
                          this.getClasses(this.state.selectedClassData);
                          this.getFoldersData();
                        }
                      });
                    }}
                  >
                    Next
                  </Button>
                </Box>
              }
            </Box>
          </Box>
        </Modal>
      </React.Fragment>
    );
  }
  renderSecTabs=()=>{
    const a11yProps=(index: any)=> {
      return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
      };
    }
    const handleChange = (event: React.ChangeEvent<{}>, newValue: number) => {
      this.setState({tabValue:newValue, taskListPageNo: 1});
      if(newValue === 0){
        setStorageData('assignTaskTab', '0')
      }else if(newValue === 1){
        setStorageData('assignTaskTab', '1')
      }else {
        setStorageData('assignTaskTab', '2')
      }
    };
    return (
      <React.Fragment>
        <Box sx={{ px:"35px",display: "flex",justifyContent: "space-between" }}>
          <StyledTabs data-test-id='handleTabValueChange' value={this.state.tabValue} indicatorColor="primary" onChange={handleChange} aria-label="simple tabs example">
            <StyledTab label="Assigned Tasks"  {...a11yProps(0)} />
            <StyledTab label="Feedbacks Sent" {...a11yProps(1)} />
            <StyledTab label="Pending Review" {...a11yProps(2)} />
          </StyledTabs>
        </Box>
      </React.Fragment>
    )
  }
  renderEditModal = () => {
    let lessonType = !this.state.activeState ? "Assignment" : "Quiz";
    return (
      <EditModal
        open={this.state.openEditModal}
        state={this.state}
        lessonType={lessonType}
        handleClose={this.handleCloseEditModal}
        handleEditClassChange={this.handleEditClassChange}
        handleLessonNameChange={this.handleLessonNameChange}
        handleEditStartDateChange={this.handleEditStartDateChange}
        handleEditDueDateChange={this.handleEditDueDateChange}
        handleLessonObjectiveChange={this.handleLessonObjectiveChange}
        handleEditAction={this.editFuncAssignedTask}
      />
    );
  }
  renderDeleteConfirmationModal = () => {
    const label = "Task";
    let lessonType = !this.state.activeState ? "Assignment" : "Quiz";
    return (
      <DeleteConfirmationModal
        open={this.state.openDeleteConfirmationModal}
        state={this.state}
        label={label}
        lessonType={lessonType}
        handleClose={this.handleCloseDeleteConfirmationModal}
        handleDeleteAction={this.deleteFuncTask}
      />
    );
  }

  render() {
    return (
      <React.Fragment>
        <Grid container style={{ overflowX: "hidden", height: "100%" }}>
          <Grid item xs={2}>
            <Sidebar />
          </Grid>
          <Grid item xs={10} style={{ overflowY: "scroll", height: "100%" }}>
            <Grid item md={12}>
              <AppHeaderWeb title={"Assign Task"} />
            </Grid>
            <Grid item md={12} data-testid="renderSwitch">


          <Box>
                <Box style={styles.tabBar} sx={{ px: "35px" }}>
                  {this.renderQuizTab()}
                    <Tab style={{...webStyles.assgnBtn,borderRadius:"8px", opacity: (this.state.role === Roles.SUB_ADMIN ? 0.5 : 1)}}  data-testId="openModalId" onClick={()=>this.setState({openAssignModal: true})} label="+ Assign New" disabled={this.state.role === Roles.SUB_ADMIN}/></Box>
                {this.renderSecTabs()}
                {
                   this.state.tabValue === 0 &&
                <Box style={styles.addButtonLayout} sx={{ px: "35px" }}>
                    <Box style={styles.searchBarLayout}>
                        <Box style={webStyles.searchbarBox}>
                          <Box style={webStyles.searchbarIconbox}> <img src={searchIcon} alt="Search Icon" /></Box>
                          <input
                            data-test-id='inputSearch'
                            placeholder={'Search by name'}
                            style={webStyles.searchFilterinput}
                            value={this.state.quizName}
                            onChange={(e)=> this.setQuizeName(e.target.value)}
                          />
                        </Box>
                        <img src={FilterIcon} />
                            
                    </Box>
                </Box>
                }
                {!this.state.activeState  && this.state.tabValue === 0 && (
                  <Assignments
                    getTaskLists={this.getTaskLists}
                    taskLists={this.state.quizList}
                    page={this.state.page}
                    pageLimit={this.state.pageLimit}
                    loading={this.state.loading}
                    tabValue={this.state.tabValue}
                    handleOpenEditModal={this.handleOpenEditModal}
                    handleOpenDeleteConfirmationModal={this.handleOpenDeleteConfirmationModal}
                    viewMyLibraryAssignment={this.viewMyLibraryAssignment}
                    handlePageChange={this.handlePageChange.bind(this)}
                  />
                )}
                {this.state.activeState && this.state.tabValue === 0 && (
                  <QuizzeList
                    quizList={this.state.quizList}
                    page={this.state.page}
                    pageLimit={this.state.pageLimit}
                    loading={this.state.loading}
                    tabValue={this.state.tabValue}
                    handleOpenEditModal={this.handleOpenEditModal}
                    handleOpenDeleteConfirmationModal={this.handleOpenDeleteConfirmationModal}
                    viewMyLibraryQuiz={this.viewMyLibraryQuiz}
                    handlePageChange={this.handlePageChange.bind(this)}
                  />
                )}
                    <TaskPagesList
                      navigation={'assigntasks'}
                      id="12"
                      activeState={this.state.activeState}
                      tabValue={this.state.tabValue}
                      taskListPageNo={this.state.taskListPageNo}
                      taskListPageLimit={this.state.taskListPageLimit}
                      setTaskPageNo={this.setTaskPageNo}
                      setTaskPageLimit={this.setTaskPageLimit}
                    />
                
            </Box> 
            
            </Grid>
         </Grid> 
         </Grid>
        {this.renderAssignModal()}
        {this.renderClassListModal()}
        {this.renderAssignTaskModal()}
        {this.renderEditModal()}
        {this.renderDeleteConfirmationModal()}
        <Modal
          style={{display:"flex", justifyContent:"center", alignItems:"center"}}
          open={this.state.successModal}
          onClose={this.handleCloseModal}
        >
          <Box style={{...webStyles.paperOption, width:"460px", height:"343px", padding: "35px 15px"}}>
            <Box style={webStyles.container}>
              <ClearIcon
                onClick={this.handleCloseModal}
                style={webStyles.crossIconOption}
              />
              <Box style={webStyles.popupContentOption}>
                <Box style={webStyles.optionsLayout}>
                  <Box style={{display:"flex", flexDirection:"column",justifyContent:"center",alignItems: "center"}}>
                    <StyledBox data-testId="openModalId234">
                      <img src={SuccessIcon} style={webStyles.imageOption} />
                    </StyledBox>
                    <Typography style={{...webStyles.titleOption, marginTop:"20px", marginBottom:"0px", textAlign: "center"}}>
                      {this.state.assignNewSelectedClassName} - {this.state.assignNewSelectedFolderName}
                    </Typography>
                    <Typography style={{fontFamily:"poppins", lineHeight:"28px", fontSize: "18"}}> {this.state.actionName === "Quiz" ? 'Quiz' : 'Assignment' } has been set successfully!</Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Modal>
      </React.Fragment>
    )
  }
}
export default AssignNewTask;
export const webStyles = {
    tabBefore: 
        {
        color: "#2B3D7D", 
        fontWeight: 500, 
        fontSize: "20px", 
        width: "218px",
        textTransform: "capitalize" as "capitalize",
        borderRadius: "4px",
        borderRight:"1px solid gray"
    },
    tabAfter: {
    fontWeight: 600,
    color: "#FFFFFF",
    textTransform: "capitalize" as "capitalize",
    backgroundColor:"#2B3D7D",
    fontSize: "20px",
    borderRadius: "4px",
    width: "218px",
    opacity:1
    },
    assgnBtn: {
        color:" #FFFFFF",
        width: "218px",
        fontSize: "20px",
        fontWeight: 500,
        opacity:1,
        textTransform: "capitalize" as "capitalize",
        backgroundImage: "linear-gradient(to right bottom, rgba(0,10,77,1) 0%, rgba(21,8,112,1) 36%, rgba(41,142,139,1) 100%)",
    },
      imageOption: {
        marginBottom: "10px",
      },
      popupContentOption: {
        display: "flex",
        flexDirection: "column" as "column",
        alignItems: "center",
      },
      container: {
        width: "100%",
      },
      titleOption: {
        fontWeight: 600,
        color: "#2B3D7D",
        fontFamily: "Poppins",
        marginBottom: "40px",
        fontSize: "28px",
      },
      optionTitle: {
        fontWeight: 500,
        fontFamily: "Poppins",
        color: "#282829",
        fontSize: "20px",
      },
      optionsLayout: {
        marginBottom: "40px",
        display: "flex",
        width: "100%",
        justifyContent: "space-evenly",
      },
      paperOption: {
        width: "740px",
        boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
        borderRadius: "10px",
        display: "flex",
        position: "absolute" as "absolute",
        padding: "35px 0",
        justifyContent: "center",
        backgroundColor: "white",
        alignItems: "center",
      },
    
      crossIconOption: {
        position: "absolute" as "absolute",
        top: "10px",
        right: "10px",
        cursor:"pointer"
      },
      tabStyle: {
        "&.MuiTab-root": {
          color: "#2B3D7D",
          fontWeight: 500,
          fontSize: "20px",
          width: "218px",
          textTransform: "capitalize" as "capitalize",
         fontFamily:"Poppins"
        },
        "&.MuiTab-root.Mui-selected": {
          fontWeight: 600,
          color: "#FFFFFF",
          textTransform: "capitalize" as "capitalize",
          backgroundImage:
            "linear-gradient(to right bottom, rgba(0,10,77,1) 0%, rgba(21,8,112,1) 36%, rgba(41,142,139,1) 100%)",
          fontSize: "20px",
          width: "218px",
        },
      },
      tabBarStyle: {
        marginTop: "30px",
        display: "flex",
        justifyContent: "start",
        marginLeft: "35px"
      },
      borderedBox: {
        display: 'flex',
        alignItems: 'baseline',
        marginLeft:"30px",
        width:"34%"
      },
      picker: {
        position: "relative" as "relative",
        "& .MuiInputAdornment-root": {
          marginRight: 0,
        },
        "& .MuiIconButton-root": {
          position: "absolute",
          left: 0,
          padding: "10px",
        },
        "& .MuiInputBase-input": {
          paddingLeft: "40px",
        },
      },
      searchbarIconbox: {
        position: "absolute" as "absolute",
        top: "13px",
        left: "10px",
      },
      searchbarBox: {
        position: "relative" as "relative",
        display: "flex",
        gap: "4px",
      },
      searchFilterinput: {
        width: "538px",
        height: "52px",
        border: "1px solid rgba(43,61,125,0.39)",
        background: "#fff",
        fontWeight: 400,
        paddingLeft: "40px",
        fontFamily: "Poppins",
        fontSize: "16px",
        borderRadius: "8px",
        '@media (max-width: 600px)': {
          width: '100%'
        },
      },
      errorTypo: {
        color: "red", paddingTop: "4px", fontSize: "14px", fontFamily: 'Poppins'
      },
      inputDateStyle: {
        border: "none", fontFamily: 'Poppins', width: '210px',
      },
      noRecords: {
        fontFamily: "Poppins",
        textAlign: "center" as "center",
        paddingTop: "35px",
      },
      borderDueTimeRadius: {
        borderBottomLeftRadius: "0px !important", borderTopLeftRadius: '0px !important', marginTop: '23px', fontFamily: 'Poppins'
      },
      borderStartTimeRadius: {
        borderBottomRightRadius: "0px !important", borderTopRightRadius: '0px !important', marginTop: '16px', fontFamily: 'Poppins'
      },
      saveTimeTypo: {
        color: "#2C2C2E",
        fontFamily: 'Poppins'
      },
      addButtonLayout: {
        display: "flex",
        justifyContent: "space-between",
        marginTop: "20px",
        marginBottom: "20px",
      },
}
