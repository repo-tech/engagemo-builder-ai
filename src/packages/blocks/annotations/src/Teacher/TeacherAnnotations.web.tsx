import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { commentIcon, highlighterIcon,moreIcon } from '../assets';
import HighlighterList from './components/HighlighterList.web';

const useStyles = makeStyles((theme) => ({
  annotationContainer: {
    position: 'absolute',
    transform: 'translateY(10px)',
    backgroundColor: '#ffffff',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: "rgba(52, 146, 159, 0.16) 0px 0px 3px 1px",
    borderRadius: '6px',
    paddingTop:'6px',
    paddingBottom:'6px'
  },
  annotationItem: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    padding: '4px 8px',
    '&:hover': {
      backgroundColor: '#f4f4f4',
    },
    '& img': {
      marginRight: '8px',
    }
  }
}));

const TeacherAnnotations = (props:any) => {
  const { tooltipPos,setShowTooltip,applyHighlight } = props;
  const [openPopover, setOpenPopover] = React.useState<boolean>(false);
  const classes = useStyles();
  
  const handleOpenPopover = (e:any) => {
    setShowTooltip(true)
    e.preventDefault();
    setOpenPopover(true);
  };
  

  const handleMouseDown = (e:any) => {
    e.preventDefault(); 
  };
  return (
    <>
      <div
        className={classes.annotationContainer}
        style={{
          left: `${tooltipPos.x}px`,
          top: `${tooltipPos.y}px`,
        }}
      >
        <div 
         data-test-id='open-colorList'
         className={classes.annotationItem}
         onClick={(e)=>handleOpenPopover(e)} 
         onMouseDown={handleMouseDown}
        >
          <img src={highlighterIcon} alt="Highlight"/>
          Add Highlight
          <img src={moreIcon} alt='more' style={{marginLeft:"10px"}}/>
        </div>
        <div className={classes.annotationItem}>
          <img src={commentIcon} alt="Comment"/>
          Add Comment
        </div>
      </div>
      {openPopover && <HighlighterList
       applyHighlight={applyHighlight}
       tooltipPos={tooltipPos}
      />}
    </>
  );
};

export default TeacherAnnotations;

