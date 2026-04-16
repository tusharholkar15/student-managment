import { HiUsers, HiChartBar, HiTrophy, HiBookOpen } from 'react-icons/hi2';
import './StatsBar.css';

function StatsBar({ students, loading }) {
  if (loading) {
    return (
      <div className="stats-bar">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="stat-card skeleton-card">
            <div className="skeleton-line w60"></div>
            <div className="skeleton-line w40"></div>
          </div>
        ))}
      </div>
    );
  }

  const totalStudents = students.length;
  const avgMarks =
    totalStudents > 0
      ? (students.reduce((sum, s) => sum + s.marks, 0) / totalStudents).toFixed(1)
      : 0;
  const topMarks = totalStudents > 0 ? Math.max(...students.map((s) => s.marks)) : 0;
  const uniqueCourses = [...new Set(students.map((s) => s.course))].length;

  const stats = [
    {
      label: 'Total Students',
      value: totalStudents,
      icon: <HiUsers />,
      color: '#6366f1',
    },
    {
      label: 'Average Marks',
      value: avgMarks,
      icon: <HiChartBar />,
      color: '#06b6d4',
    },
    {
      label: 'Highest Marks',
      value: topMarks,
      icon: <HiTrophy />,
      color: '#f59e0b',
    },
    {
      label: 'Courses',
      value: uniqueCourses,
      icon: <HiBookOpen />,
      color: '#10b981',
    },
  ];

  return (
    <div className="stats-bar">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="stat-card"
          style={{
            '--stat-color': stat.color,
            animationDelay: `${i * 0.1}s`,
          }}
        >
          <div className="stat-icon">{stat.icon}</div>
          <div className="stat-info">
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsBar;
