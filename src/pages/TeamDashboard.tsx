import { useState } from "react";
import { useNavigate } from "react-router-dom";

type Panel = "overview" | "upload" | "album" | "announcements" | "social" | "submissions" | "security";

const navItems: { key: Panel; label: string; icon: string }[] = [
  { key: "overview", label: "Overview", icon: "📊" },
  { key: "upload", label: "Upload Content", icon: "📁" },
  { key: "album", label: "Album Settings", icon: "📷" },
  { key: "announcements", label: "Announcements", icon: "📢" },
  { key: "social", label: "Social Links", icon: "🔗" },
  { key: "submissions", label: "Stats & Streams", icon: "📬" },
  { key: "security", label: "Security", icon: "🔒" },
];

const DashCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-dark-2 border border-paper/[0.07] rounded-md p-7 mb-5 ${className}`}>
    {children}
  </div>
);

const DashCardTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="font-ui font-semibold text-[15px] text-paper/70 uppercase tracking-wider mb-[18px]">{children}</h3>
);

const DashInput = ({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div className="mb-3">
    <label className="font-mono text-[9px] tracking-[1.5px] uppercase text-amber block mb-1.5">{label}</label>
    <input
      className="w-full bg-dark-3 border border-paper/10 rounded px-3.5 py-2.5 font-ui text-sm text-paper focus:outline-none focus:border-primary transition-colors placeholder:text-paper/30"
      {...props}
    />
  </div>
);

const DashBtn = ({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    className="bg-primary text-paper font-ui font-medium text-[13px] px-5 py-2.5 rounded border-none cursor-pointer hover:bg-coral transition-colors"
    {...props}
  >
    {children}
  </button>
);

const UploadZone = ({ icon, label, hint }: { icon: string; label: string; hint: string }) => (
  <div className="border-2 border-dashed border-primary/30 rounded-md p-10 text-center mb-4 cursor-pointer hover:border-primary hover:bg-primary/[0.06] transition-all">
    <div className="text-[32px] mb-3">{icon}</div>
    <div className="font-ui text-sm text-paper/50 mb-2">{label}</div>
    <div className="font-mono text-[10px] text-paper/25 tracking-wider uppercase">{hint}</div>
  </div>
);

const ToggleSwitch = ({ on, onToggle }: { on: boolean; onToggle: () => void }) => (
  <div
    onClick={onToggle}
    className={`w-[42px] h-[22px] rounded-full cursor-pointer relative transition-colors ${on ? "bg-primary" : "bg-paper/10"}`}
  >
    <div className={`w-[18px] h-[18px] bg-white rounded-full absolute top-[2px] transition-transform ${on ? "translate-x-[22px]" : "translate-x-[2px]"}`} />
  </div>
);

const TeamDashboard = () => {
  const navigate = useNavigate();
  const [panel, setPanel] = useState<Panel>("overview");
  const [stats, setStats] = useState({ observations: 0, contributors: 0, insights: 0, albums: 0 });
  const [albumOpen, setAlbumOpen] = useState(true);
  const [announcements, setAnnouncements] = useState<{ text: string; date: string }[]>([]);
  const [newAnnouncement, setNewAnnouncement] = useState("");
  const [confirmMsg, setConfirmMsg] = useState("");

  const showConfirm = (msg: string) => {
    setConfirmMsg(msg);
    setTimeout(() => setConfirmMsg(""), 2500);
  };

  const postAnnouncement = () => {
    if (!newAnnouncement.trim()) return;
    setAnnouncements([{ text: newAnnouncement, date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) }, ...announcements]);
    setNewAnnouncement("");
  };

  return (
    <div className="bg-dark min-h-screen pt-[68px]">
      {/* Header */}
      <div className="bg-dark-2 border-b border-paper/[0.07] px-6 md:px-10 py-6 flex justify-between items-center">
        <h1 className="font-display font-semibold text-[28px] text-paper">⚙ Team Dashboard — The Kural</h1>
        <div className="flex gap-4 items-center">
          <span className="font-mono text-[10px] text-amber tracking-wider">ADMIN ACCESS</span>
          <button onClick={() => navigate("/")} className="font-ui text-[13px] text-paper/40 bg-transparent border-none cursor-pointer underline hover:text-coral transition-colors">
            Sign Out
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="px-6 md:px-10 py-9 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 max-w-[1200px]">
        {/* Sidebar */}
        <div className="flex flex-col gap-3">
          <DashCard className="!p-3.5">
            <div className="font-mono text-[9px] text-amber tracking-[1.5px] uppercase mb-3">Navigation</div>
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setPanel(item.key)}
                className={`w-full text-left px-4 py-3.5 rounded font-ui text-sm cursor-pointer transition-all border mb-1 ${
                  panel === item.key
                    ? "bg-primary/20 border-primary text-paper"
                    : "bg-dark-2 border-paper/[0.07] text-paper/60 hover:bg-primary/20 hover:border-primary hover:text-paper"
                }`}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </DashCard>
        </div>

        {/* Panels */}
        <div className="min-w-0">
          {/* OVERVIEW */}
          {panel === "overview" && (
            <div>
              <h2 className="font-display font-semibold text-[28px] text-paper mb-6">Overview</h2>
              <div className="grid grid-cols-2 gap-4 mb-5">
                {[
                  { label: "Total Observations", value: stats.observations },
                  { label: "Contributors", value: stats.contributors },
                  { label: "Albums Published", value: stats.albums },
                  { label: "Published Insights", value: stats.insights },
                ].map((s) => (
                  <div key={s.label} className="bg-dark-3 rounded p-5 text-center">
                    <span className="font-display font-bold text-[40px] text-amber block">{s.value}</span>
                    <span className="font-mono text-[9px] tracking-[1.5px] uppercase text-paper/35 mt-1 block">{s.label}</span>
                  </div>
                ))}
              </div>
              <DashCard>
                <DashCardTitle>Quick Actions</DashCardTitle>
                <div className="flex gap-2.5 flex-wrap">
                  <DashBtn onClick={() => setPanel("upload")}>Upload Content</DashBtn>
                  <DashBtn onClick={() => setPanel("album")}>Edit Album</DashBtn>
                  <DashBtn onClick={() => setStats({ ...stats, observations: stats.observations + 1 })}>+ Add Observation</DashBtn>
                  <DashBtn onClick={() => setStats({ ...stats, contributors: stats.contributors + 1 })}>+ Add Contributor</DashBtn>
                </div>
              </DashCard>
            </div>
          )}

          {/* UPLOAD */}
          {panel === "upload" && (
            <div>
              <h2 className="font-display font-semibold text-[28px] text-paper mb-6">Upload Content</h2>
              <DashCard>
                <DashCardTitle>Upload Observations</DashCardTitle>
                <p className="font-body text-[13px] text-paper/40 leading-relaxed mb-4">Upload observation submissions as CSV, JSON, or individual text files. These will appear in the Explore archive.</p>
                <UploadZone icon="📄" label="Click to upload or drag & drop observation files" hint="CSV · JSON · TXT · DOCX — max 10MB per file" />
                <DashBtn onClick={() => showConfirm("✓ Upload functionality requires Lovable Cloud")}>Process & Add to Archive</DashBtn>
                {confirmMsg && <span className="font-ui text-xs text-paper/30 ml-3">{confirmMsg}</span>}
              </DashCard>
              <DashCard>
                <DashCardTitle>Upload Photo Album Images</DashCardTitle>
                <p className="font-body text-[13px] text-paper/40 leading-relaxed mb-4">Upload images for the current Quarterly Photo Album. Images will be staged for editorial review.</p>
                <UploadZone icon="🖼️" label="Click to upload or drag & drop photographs" hint="JPEG · PNG — min 1200px wide — max 15MB per file" />
                <DashBtn>Stage for Review</DashBtn>
              </DashCard>
              <DashCard>
                <DashCardTitle>Upload Research Insights</DashCardTitle>
                <p className="font-body text-[13px] text-paper/40 leading-relaxed mb-4">Upload peer-reviewed insight essays or analyses to be published in the Explore archive.</p>
                <UploadZone icon="📝" label="Click to upload or drag & drop research essays" hint="PDF · DOCX · MD — max 20MB per file" />
                <DashBtn>Publish to Insights</DashBtn>
              </DashCard>
            </div>
          )}

          {/* ALBUM SETTINGS */}
          {panel === "album" && (
            <div>
              <h2 className="font-display font-semibold text-[28px] text-paper mb-6">Album Settings</h2>
              <DashCard>
                <DashCardTitle>Current Album</DashCardTitle>
                <DashInput label="Album Title" placeholder="e.g. Thresholds" defaultValue="Thresholds" />
                <DashInput label="Issue Number & Year" placeholder="e.g. Issue 01 · 2026" defaultValue="Issue 01 · 2026" />
                <div className="mb-3">
                  <label className="font-mono text-[9px] tracking-[1.5px] uppercase text-amber block mb-1.5">Album Description</label>
                  <textarea
                    className="w-full bg-dark-3 border border-paper/10 rounded px-3.5 py-2.5 font-ui text-sm text-paper focus:outline-none focus:border-primary min-h-[80px] resize-y placeholder:text-paper/30"
                    defaultValue="Thresholds are among the most sociologically rich spaces in human life — they mark transitions between social worlds."
                  />
                </div>
                <DashInput label="Submission Deadline" type="date" />
                <div className="flex justify-between items-center py-3 border-b border-paper/5">
                  <span className="font-ui text-sm text-paper/65">Submissions Open</span>
                  <ToggleSwitch on={albumOpen} onToggle={() => setAlbumOpen(!albumOpen)} />
                </div>
                <div className="mt-4">
                  <DashBtn onClick={() => showConfirm("✓ Saved")}>Save Album Settings</DashBtn>
                  {confirmMsg && <span className="font-ui text-xs text-paper/30 ml-3">{confirmMsg}</span>}
                </div>
              </DashCard>
            </div>
          )}

          {/* ANNOUNCEMENTS */}
          {panel === "announcements" && (
            <div>
              <h2 className="font-display font-semibold text-[28px] text-paper mb-6">Announcements</h2>
              <DashCard>
                <DashCardTitle>Post New Announcement</DashCardTitle>
                <textarea
                  className="w-full bg-dark-3 border border-paper/10 rounded px-3.5 py-2.5 font-ui text-sm text-paper focus:outline-none focus:border-primary min-h-[80px] resize-y mb-3 placeholder:text-paper/30"
                  placeholder="Write an announcement for the ticker, homepage, or community..."
                  value={newAnnouncement}
                  onChange={(e) => setNewAnnouncement(e.target.value)}
                />
                <DashBtn onClick={postAnnouncement}>Post Announcement</DashBtn>
              </DashCard>
              <DashCard>
                <DashCardTitle>Current Announcements</DashCardTitle>
                {announcements.length === 0 ? (
                  <p className="font-body italic text-[13px] text-paper/30">No announcements yet.</p>
                ) : (
                  announcements.map((a, i) => (
                    <div key={i} className="bg-dark-3 rounded p-4 mb-2.5 relative">
                      <div className="font-body text-sm text-paper/65 mb-1.5">{a.text}</div>
                      <div className="font-mono text-[9px] text-amber tracking-wider">{a.date}</div>
                      <button
                        onClick={() => setAnnouncements(announcements.filter((_, j) => j !== i))}
                        className="absolute top-3 right-3 bg-transparent border-none text-paper/20 text-base cursor-pointer hover:text-coral"
                      >
                        ×
                      </button>
                    </div>
                  ))
                )}
              </DashCard>
            </div>
          )}

          {/* SOCIAL */}
          {panel === "social" && (
            <div>
              <h2 className="font-display font-semibold text-[28px] text-paper mb-6">Social Media Links</h2>
              <DashCard>
                <DashCardTitle>Update Handles</DashCardTitle>
                <DashInput label="Instagram Handle" placeholder="@handle" defaultValue="@thekural.in" />
                <DashInput label="X (Twitter) Handle" placeholder="@handle" defaultValue="@the_kural" />
                <DashInput label="Threads Handle" placeholder="@handle" defaultValue="@thekural.in" />
                <DashInput label="LinkedIn URL" placeholder="linkedin.com/company/..." defaultValue="The Kural" />
                <DashBtn onClick={() => showConfirm("✓ Saved")}>Save Social Links</DashBtn>
                {confirmMsg && <span className="font-ui text-xs text-paper/30 ml-3">{confirmMsg}</span>}
              </DashCard>
            </div>
          )}

          {/* SUBMISSIONS / STATS */}
          {panel === "submissions" && (
            <div>
              <h2 className="font-display font-semibold text-[28px] text-paper mb-6">Stats & Submission Streams</h2>
              <DashCard>
                <DashCardTitle>Stream Status</DashCardTitle>
                {["Seeing Society — Open for Submissions", "Analyses & Interventions — Always Open", "Criticulture — Always Open"].map((s) => (
                  <div key={s} className="flex justify-between items-center py-3 border-b border-paper/5">
                    <span className="font-ui text-sm text-paper/65">{s}</span>
                    <ToggleSwitch on={true} onToggle={() => {}} />
                  </div>
                ))}
              </DashCard>
              <DashCard>
                <DashCardTitle>Set Statistics Manually</DashCardTitle>
                <div className="grid grid-cols-2 gap-3">
                  <DashInput label="Observations" type="number" value={stats.observations} onChange={(e) => setStats({ ...stats, observations: Number(e.target.value) })} />
                  <DashInput label="Contributors" type="number" value={stats.contributors} onChange={(e) => setStats({ ...stats, contributors: Number(e.target.value) })} />
                  <DashInput label="Published Insights" type="number" value={stats.insights} onChange={(e) => setStats({ ...stats, insights: Number(e.target.value) })} />
                  <DashInput label="Albums Published" type="number" value={stats.albums} onChange={(e) => setStats({ ...stats, albums: Number(e.target.value) })} />
                </div>
                <DashBtn onClick={() => showConfirm("✓ Stats updated")}>Save Statistics</DashBtn>
                {confirmMsg && <span className="font-ui text-xs text-paper/30 ml-3">{confirmMsg}</span>}
              </DashCard>
            </div>
          )}

          {/* SECURITY */}
          {panel === "security" && (
            <div>
              <h2 className="font-display font-semibold text-[28px] text-paper mb-6">Security</h2>
              <DashCard>
                <DashCardTitle>Change Username</DashCardTitle>
                <DashInput label="New Username" placeholder="Enter new username" />
                <DashBtn onClick={() => showConfirm("Username changes require Lovable Cloud")}>Update Username</DashBtn>
                {confirmMsg && <span className="font-ui text-xs text-paper/30 ml-3">{confirmMsg}</span>}
              </DashCard>
              <DashCard>
                <DashCardTitle>Change Password</DashCardTitle>
                <DashInput label="New Password" type="password" placeholder="At least 8 characters" />
                <DashInput label="Confirm Password" type="password" placeholder="Repeat password" />
                <DashBtn onClick={() => showConfirm("Password changes require Lovable Cloud")}>Update Password</DashBtn>
              </DashCard>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamDashboard;
