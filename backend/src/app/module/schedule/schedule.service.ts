import { addHours, addMinutes, format } from "date-fns";
import { ICreateSchedulePayload } from "./schedule.interface"


const createSchedule = async(payload : ICreateSchedulePayload) => {

   const {startDate, endDate, startTime, endTime} = payload;

   const interval = 30;   // adha ghontar session

   const currentDate = new Date(startDate);
   const lastDate = new Date(endDate);


   const schedule = [];

   while(currentDate <= lastDate) {

    const startDateTime = new Date(
        addMinutes(
            addHours(
                `${format(currentDate, "yyyy-MM-dd")}`,
                Number(startTime.split(":")[0])
            ),
            Number(startTime.split(":")[1])
        )
    );

   }

}


const getAllSchedule = async() => {


}


const getScheduleByID = async() => {


}


const updateSchedule = async() => {


}


const deleteSchedule = async() => {


}


export const ScheduleService = {
    createSchedule,
    getAllSchedule,
    getScheduleByID,
    updateSchedule,
    deleteSchedule
}