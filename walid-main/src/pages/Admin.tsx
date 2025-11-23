import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Plus, Edit, Trash2, Shield } from "lucide-react";

const Admin = () => {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [posts, setPosts] = useState<any[]>([]);
  const [videos, setVideos] = useState<any[]>([]);
  const [research, setResearch] = useState<any[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      navigate("/auth");
    }
  }, [user, isAdmin, loading, navigate]);

  useEffect(() => {
    if (isAdmin) {
      loadData();
    }
  }, [isAdmin]);

  const loadData = async () => {
    setDataLoading(true);
    
    const [postsRes, videosRes, researchRes] = await Promise.all([
      supabase.from("posts").select("*").order("created_at", { ascending: false }),
      supabase.from("videos").select("*").order("created_at", { ascending: false }),
      supabase.from("research").select("*").order("created_at", { ascending: false }),
    ]);

    if (postsRes.data) setPosts(postsRes.data);
    if (videosRes.data) setVideos(videosRes.data);
    if (researchRes.data) setResearch(researchRes.data);
    
    setDataLoading(false);
  };

  const deletePost = async (id: string) => {
    const { error } = await supabase.from("posts").delete().eq("id", id);
    
    if (error) {
      toast({
        title: "خطأ في الحذف",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({ title: "تم الحذف بنجاح" });
      loadData();
    }
  };

  const deleteVideo = async (id: string) => {
    const { error } = await supabase.from("videos").delete().eq("id", id);
    
    if (error) {
      toast({
        title: "خطأ في الحذف",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({ title: "تم الحذف بنجاح" });
      loadData();
    }
  };

  const deleteResearch = async (id: string) => {
    const { error } = await supabase.from("research").delete().eq("id", id);
    
    if (error) {
      toast({
        title: "خطأ في الحذف",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({ title: "تم الحذف بنجاح" });
      loadData();
    }
  };

  const togglePublish = async (type: "posts" | "videos" | "research", id: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from(type)
      .update({ published: !currentStatus })
      .eq("id", id);
    
    if (error) {
      toast({
        title: "خطأ في التحديث",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({ title: "تم التحديث بنجاح" });
      loadData();
    }
  };

  if (loading || dataLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5" dir="rtl">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <Card className="mb-8 shadow-elegant">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-3xl">
              <Shield className="w-8 h-8 text-primary" />
              لوحة التحكم
            </CardTitle>
            <CardDescription>إدارة المحتوى والموارد</CardDescription>
          </CardHeader>
        </Card>

        <Tabs defaultValue="posts" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="posts">المقالات ({posts.length})</TabsTrigger>
            <TabsTrigger value="videos">الفيديوهات ({videos.length})</TabsTrigger>
            <TabsTrigger value="research">الأبحاث ({research.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="space-y-4">
            <Button onClick={() => navigate("/admin/new-post")} className="mb-4">
              <Plus className="w-4 h-4 ml-2" />
              إضافة مقال جديد
            </Button>
            
            {posts.map((post) => (
              <Card key={post.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle>{post.title}</CardTitle>
                      <CardDescription className="mt-2">{post.excerpt}</CardDescription>
                      <div className="flex items-center gap-4 mt-4">
                        <span className="text-sm text-muted-foreground">التصنيف: {post.category}</span>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={post.published}
                            onCheckedChange={() => togglePublish("posts", post.id, post.published)}
                          />
                          <Label>{post.published ? "منشور" : "مسودة"}</Label>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="destructive" size="sm" onClick={() => deletePost(post.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="videos" className="space-y-4">
            <Button onClick={() => navigate("/admin/new-video")} className="mb-4">
              <Plus className="w-4 h-4 ml-2" />
              إضافة فيديو جديد
            </Button>
            
            {videos.map((video) => (
              <Card key={video.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle>{video.title}</CardTitle>
                      <CardDescription className="mt-2">{video.description}</CardDescription>
                      <div className="flex items-center gap-4 mt-4">
                        <span className="text-sm text-muted-foreground">التصنيف: {video.category}</span>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={video.published}
                            onCheckedChange={() => togglePublish("videos", video.id, video.published)}
                          />
                          <Label>{video.published ? "منشور" : "مسودة"}</Label>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="destructive" size="sm" onClick={() => deleteVideo(video.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="research" className="space-y-4">
            <Button onClick={() => navigate("/admin/new-research")} className="mb-4">
              <Plus className="w-4 h-4 ml-2" />
              إضافة بحث جديد
            </Button>
            
            {research.map((item) => (
              <Card key={item.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle>{item.title}</CardTitle>
                      <CardDescription className="mt-2">{item.description}</CardDescription>
                      <div className="flex items-center gap-4 mt-4">
                        <span className="text-sm text-muted-foreground">التصنيف: {item.category}</span>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={item.published}
                            onCheckedChange={() => togglePublish("research", item.id, item.published)}
                          />
                          <Label>{item.published ? "منشور" : "مسودة"}</Label>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="destructive" size="sm" onClick={() => deleteResearch(item.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
};

export default Admin;
