import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

function TestPage() {
  const { id } = useParams()

  const [groups, setGroups] = useState([])
  const [answers, setAnswers] = useState({})
  const [score, setScore] = useState(null)

  useEffect(() => {
    fetch(`http://localhost:8000/api/user/test/${id}`)
      .then(res => res.json())
      .then(data => {
        console.log("DATA:", data)
        setGroups(data.groups || [])
      })
      .catch(err => console.error(err))
  }, [id])

  const handleSelect = (questionId, option) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: option
    }))
  }

  const handleSubmit = () => {
    let correct = 0
    let total = 0

    groups.forEach(group => {
      group.questions.forEach(q => {
        total++
        if (answers[q._id] === q.answer) {
          correct++
        }
      })
    })

    setScore(`${correct}/${total}`)
  }

  return (
    <div className="container mt-4">
      <h2>📝 TOEIC TEST</h2>

      {groups.map((group, index) => (
        <div key={group._id} className="mb-4">

          <h4>Part {group.part}</h4>

          {group.audio && (
            <audio
              controls
              src={`http://localhost:8000/uploads/${group.audio}`}
            />
          )}

          {group.passage && <p>{group.passage}</p>}

          {group.questions.map((q, i) => (
            <div key={q._id} className="card p-3 mt-2">

              <p><b>{index + 1}.{i + 1} {q.question}</b></p>

              {q.options.map((opt, idx) => (
                <div key={idx}>
                  <input
                    type="radio"
                    name={q._id}
                    checked={answers[q._id] === opt}
                    onChange={() => handleSelect(q._id, opt)}
                  />
                  {opt}
                </div>
              ))}

            </div>
          ))}
        </div>
      ))}

      <button onClick={handleSubmit} className="btn btn-success">
        Nộp bài
      </button>

      {score && <h4>Điểm: {score}</h4>}
    </div>
  )
}

export default TestPage