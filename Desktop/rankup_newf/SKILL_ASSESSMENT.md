# Skill Assessment Feature

The Skill Assessment is a comprehensive diagnostic quiz that evaluates users' programming knowledge across multiple domains and assigns them a skill level: **Beginner**, **Medium**, or **Expert**.

## Overview

The assessment system helps users:
- 🎯 Understand their current programming knowledge level
- 📊 Track progress over time with assessment history
- 🚀 Receive personalized learning recommendations
- 🏆 Match with opponents of similar skill levels
- 📈 Set goals for skill improvement

## How It Works

### Assessment Structure

**12 Questions across 3 Difficulty Levels:**

1. **Easy (4 Questions)** - Basic programming concepts
   - Variables, data structures, sorting, OOP
   - Weight: 1 point per correct answer

2. **Medium (4 Questions)** - Intermediate knowledge
   - Time complexity, data structure tradeoffs, algorithm efficiency
   - Weight: 2 points per correct answer

3. **Hard (4 Questions)** - Advanced concepts
   - Binary search trees, merge sort complexity, dynamic programming
   - Weight: 3 points per correct answer

### Skill Level Determination

Skill levels are calculated based on **percentage score**:

| Percentage | Level | Description |
|-----------|-------|-------------|
| 75%+ | Expert 👑 | Advanced knowledge of algorithms and design patterns |
| 50-74% | Medium 📚 | Intermediate understanding with good fundamentals |
| <50% | Beginner 🌱 | Foundational knowledge, focus on basics |

### Score Calculation

- **Maximum Score**: 96 points
  - Easy: 4 × 1 = 4 points
  - Medium: 4 × 2 = 8 points
  - Hard: 4 × 3 = 12 points
  - Total: 24 points per category = 96 points max

- **Percentage**: (User Score / 96) × 100

## Features

### 📋 Assessment Interface

- **Progress Tracking**: Real-time progress bar shows current position
- **Clear Feedback**: Immediate indication of correct/incorrect answers
- **Category Display**: Shows which topic each question covers
- **Difficulty Badges**: Color-coded difficulty indicators
- **Timer Display**: See countdown while answering (if integrated)

### 🎬 Results Screen

After completion, users see:

- **Skill Level Badge**: Visual representation of their level
- **Score Display**: Points earned and maximum possible
- **Accuracy Percentage**: Percentage-based scoring
- **Level Statistics**: Comparison and breakdown
- **Recommendations**: Personalized learning suggestions
- **Action Buttons**: Options to return to dashboard or retake

### 📚 Learning Recommendations

Based on skill level, users receive tailored advice:

**Beginner:**
- Learn fundamental data structures (Arrays, Linked Lists, Stacks)
- Practice basic sorting algorithms (Bubble Sort, Selection Sort)
- Master time and space complexity analysis

**Medium:**
- Deepen knowledge of advanced data structures (Trees, Graphs)
- Study design patterns and system design principles
- Practice dynamic programming problems

**Expert:**
- Engage in competitive programming challenges
- Contribute to open source projects
- Mentor others and solve advanced algorithmic problems

### 📊 Assessment History

Users can view their assessment history:
- Previous assessment dates
- Scores and percentages
- Skill levels achieved
- Progress trends

## API Endpoints

### Submit Assessment
```
POST /api/skill-assessment/submit
Authorization: Bearer {token}
Content-Type: application/json

{
  "score": 72,
  "maxScore": 96,
  "skillLevel": "Expert"
}

Response:
{
  "message": "Skill assessment saved successfully",
  "skillLevel": "Expert",
  "user": { ... }
}
```

### Get Assessment History
```
GET /api/skill-assessment/history
Authorization: Bearer {token}

Response:
[
  {
    "date": "2025-03-25T14:30:00.000Z",
    "score": 72,
    "maxScore": 96,
    "percentage": 75,
    "level": "Expert"
  },
  ...
]
```

## Questions Included

### Easy Questions (Basic)
1. What is a variable?
2. Which is a linear data structure?
3. What is the purpose of sorting?
4. What does OOP stand for?

### Medium Questions (Intermediate)
5. Time complexity of binary search?
6. Main disadvantage of arrays?
7. Most efficient sorting algorithm?
8. Pass by value vs pass by reference?

### Hard Questions (Advanced)
9. BST search time complexity?
10. Space complexity of merge sort?
11. Purpose of dynamic programming?
12. Hash collision handling?

## User Flow

1. **Access Assessment**
   - Click "Assess Your Skills" on Dashboard
   - Or navigate from Navbar → Skill Assessment

2. **Take Assessment**
   - Answer 12 questions sequentially
   - See immediate feedback (correct/incorrect)
   - Watch progress bar advance

3. **View Results**
   - See skill level and score
   - Read personalized recommendations
   - View accuracy percentage

4. **Next Steps Options**
   - Go to Dashboard (continue with the app)
   - Retake Assessment (improve your score)

## Context Integration

The assessment is integrated with the user's profile:

```javascript
// In AuthContext
const { updateUserSkillLevel } = useAuth()

// Updates user skill level in real-time
updateUserSkillLevel('Expert')
```

## Persistence

Assessment data is saved:
- ✅ Locally in browser (temporary)
- ✅ In backend database (persistent)
- ✅ In user localStorage (quick access)

## Future Enhancements

- [ ] Category-specific assessments (Algorithms, Data Structures, etc.)
- [ ] Adaptive difficulty (questions adjust based on performance)
- [ ] Timed assessments (complete within time limit)
- [ ] Certification badges (earned at certain levels)
- [ ] Peer comparisons (see how you rank against others)
- [ ] Detailed performance analytics (breakdown by topic)
- [ ] Spaced repetition (remind users to retake after 30 days)
- [ ] Question versioning (different versions of quiz)

## Implementation Details

### Frontend
- **Component**: `src/pages/SkillAssessment.jsx`
- **State Management**: React hooks (useState)
- **API Service**: `skillAssessmentAPI` in `src/services/api.js`
- **Navigation**: Protected route via AuthContext

### Backend
- **Endpoints**: `/api/skill-assessment/*`
- **Authentication**: JWT token required
- **Database**: User.assessments array (in-memory, upgradeable to MongoDB)
- **Calculation**: Server-side validation of results

## Testing

### Test Cases

1. **Complete Assessment**
   - Take all 12 questions
   - Verify skill level assignment
   - Check results display

2. **Retake Assessment**
   - Take assessment again
   - Verify previous data doesn't interfere
   - Check that score updates

3. **View History**
   - Complete assessment
   - Navigate to history endpoint
   - Verify past attempts are listed

4. **API Integration**
   - Verify POST request includes correct data
   - Check backend saves assessment
   - Validate user skill level updates

## Tips for Users

- ✅ **Be Honest**: Answer based on actual knowledge, not guesses
- ✅ **Review Answers**: You'll see correct answer after submission
- ✅ **Take Your Time**: No time limit, take as long as needed
- ✅ **Retake Later**: You can retake assessment to track progress
- ✅ **Use Resources**: Study the recommended topics before retaking

## FAQs

**Q: Can I retake the assessment?**
A: Yes! You can retake anytime to see if you've improved.

**Q: Does my previous score get deleted?**
A: No, all past attempts are saved in your assessment history.

**Q: How often should I retake?**
A: Recommended: Every 2 weeks after focused learning.

**Q: What if I score between levels?**
A: Your exact percentage is displayed. Skill levels are thresholds.

**Q: Can I see which questions I got wrong?**
A: Yes, feedback is shown immediately after each answer.

**Q: Does assessment affect my rank?**
A: Skill level determines matchmaking. Duel performance affects rank.

## Questions Bank Expansion

To add more questions:

1. Edit `src/pages/SkillAssessment.jsx`
2. Add to `assessmentQuestions` array
3. Follow the same structure:
```javascript
{
  id: 13,
  category: 'Category Name',
  difficulty: 'Easy|Medium|Hard',
  question: 'Question text?',
  options: [
    { text: 'Option A', correct: true/false, weight: 1|2|3 },
    { text: 'Option B', correct: true/false, weight: 0 },
    // ... more options
  ]
}
```

4. Update backend `/api/questions` endpoint to include assessment questions
5. Test thoroughly

---

**Ready to assess your skills?** Click "Assess Your Skills" on the Dashboard! 🚀
