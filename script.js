// The provided course information.
const courseInfo = {
  id: 451,
  name: "Introduction to JavaScript"
};

// The provided assignment group.
const assignmentGroup = {
  id: 12345,
  name: "Fundamentals of JavaScript",
  course_id: 451,
  group_weight: 25,
  assignments: [
    {
      id: 1,
      name: "Declare a Variable",
      due_at: "2023-01-25",
      points_possible: 50
    },
    {
      id: 2,
      name: "Write a Function",
      due_at: "2023-02-27",
      points_possible: 150
    },
    {
      id: 3,
      name: "Code the World",
      due_at: "3156-11-15",
      points_possible: 500
    }
  ]
};

// The provided learner submission data.
const learnerSubmissions = [
  {
    learner_id: 125,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-25",
      score: 47
    }
  },
  {
    learner_id: 125,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-02-12",
      score: 150
    }
  },
  {
    learner_id: 125,
    assignment_id: 3,
    submission: {
      submitted_at: "2023-01-25",
      score: 400
    }
  },
  {
    learner_id: 132,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-24",
      score: 39
    }
  },
  {
    learner_id: 132,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-03-07",
      score: 140
    }
  }
];


function getLearnerData(course, ag, submissions){
  try {
    if(ag.course_id !== course.id){
      throw new Error("Assignment group does not belong to the specified course");
    }

    const today = new Date();
    const validAssignments = [];

    for (let i = 0; i < ag.assignments.length; i++){
      const assignment = ag.assignments[i];
      const dueDate = new Date(assignment.due_at);

      if (dueDate <= today && typeof assignment.points_possible === "number" && assignment.points_possible > 0){
        validAssignments.push(assignment);
      }
    }

    const assignmentMap = {};
    for (let j = 0; j < validAssignments.length; j++){
      const a = validAssignments[j];
      assignmentMap[a.id] = a;
    }

    const learnerMap = {};

    for (let k = 0; k < submissions.length; k++){
      const {learner_id, assignment_id, submission: sub} = submissions[k];
      const assignment = assignmentMap[assignment_id];

      if (!assignment || typeof sub.score !== "number"){
        continue;
      }

      const dueDate = new Date(assignment.due_at);
      const submittedDate = new Date(sub.submitted_at);
      let score = sub.score;

      if (submittedDate > dueDate){
        score -= assignment.points_possible * 0.1;
      }

      if (score < 0){
        score = 0;
      }

      if (!learnerMap[learner_id]){
        learnerMap[learner_id] = {
          id: learner_id,
          totalScore: 0,
          totalPossible: 0
        };
      }

      const normalized = parseFloat((score/assignment.points_possible).toFixed(3));
      learnerMap[learner_id][assignment_id] = normalized;
      learnerMap[learner_id].totalScore += score;
      learnerMap[learner_id].totalPossible += assignment.points_possible;
    }

    const result = [];

    for (const learnerId in learnerMap){
      const learner = learnerMap[learnerId];
      const avg = learner.totalPossible > 0 ? parseFloat((learner.totalScore / learner.totalPossible).toFixed(3)) : 0;

      delete learner.totalScore;
      delete learner.totalPossible;

      learner.avg = avg;
      result.push(learner);
    }

    return result;
  } catch (error) {
    console.error("Error:", error.message);
    return [];
  }
}

const result = getLearnerData(courseInfo, assignmentGroup, learnerSubmissions);
console.log(result);

