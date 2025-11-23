import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MessageSquare, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const commentSchema = z.object({
  name: z.string().trim().min(1, "الاسم مطلوب").max(100, "الاسم طويل جداً"),
  email: z.string().trim().email("البريد الإلكتروني غير صالح").max(255),
  comment: z.string().trim().min(1, "التعليق مطلوب").max(1000, "التعليق طويل جداً"),
});

interface Comment {
  id: number;
  name: string;
  date: string;
  comment: string;
  initials: string;
}

const CommentSection = () => {
  const { toast } = useToast();
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      name: "د. أحمد محمد",
      date: "منذ 3 أيام",
      comment: "مقال رائع ومفيد جداً. شكراً على هذا الجهد المميز في شرح الموضوع بطريقة واضحة ومبسطة.",
      initials: "أم",
    },
    {
      id: 2,
      name: "سارة علي",
      date: "منذ 5 أيام",
      comment: "موضوع مهم جداً ويستحق المزيد من البحث والدراسة. أتمنى المزيد من المقالات في هذا المجال.",
      initials: "سع",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    comment: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const validatedData = commentSchema.parse(formData);
      
      const newComment: Comment = {
        id: comments.length + 1,
        name: validatedData.name,
        date: "الآن",
        comment: validatedData.comment,
        initials: validatedData.name.split(" ").slice(0, 2).map(n => n[0]).join(""),
      };

      setComments([newComment, ...comments]);
      setFormData({ name: "", email: "", comment: "" });
      setErrors({});
      
      toast({
        title: "تم إضافة التعليق",
        description: "شكراً لمشاركتك، تعليقك قيد المراجعة",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(newErrors);
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Comments List */}
      <div>
        <h3 className="text-2xl font-bold mb-6 text-primary flex items-center gap-2">
          <MessageSquare className="w-6 h-6" />
          التعليقات ({comments.length})
        </h3>
        <div className="space-y-4">
          {comments.map((comment) => (
            <Card key={comment.id}>
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary text-primary-foreground font-bold">
                      {comment.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-primary">{comment.name}</h4>
                      <span className="text-sm text-muted-foreground">{comment.date}</span>
                    </div>
                    <p className="text-foreground leading-relaxed">{comment.comment}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Comment Form */}
      <Card className="shadow-elegant">
        <CardContent className="p-6">
          <h3 className="text-2xl font-bold mb-6 text-primary">أضف تعليقك</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Input
                  placeholder="الاسم *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="البريد الإلكتروني *"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
              </div>
            </div>
            <div>
              <Textarea
                placeholder="تعليقك *"
                rows={4}
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                className={errors.comment ? "border-red-500" : ""}
              />
              {errors.comment && <p className="text-sm text-red-500 mt-1">{errors.comment}</p>}
            </div>
            <Button type="submit" size="lg" className="w-full md:w-auto font-semibold">
              <Send className="w-4 h-4 ml-2" />
              إرسال التعليق
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommentSection;
